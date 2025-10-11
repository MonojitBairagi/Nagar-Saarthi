import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import { Ticket } from "../models/ticketModel.js";
import { User } from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import cloudinary from "../config/cloudinary.js";


// ✅ ADD TICKET (Cloudinary Only)
export const addTicket = catchAsyncErrors(async (req, res, next) => {
  const { issue, location, description, addedDate } = req.body;

  if (!issue || !location || !description) {
    return next(new ErrorHandler("All fields are required", 400));
  }

  let imageUrl = null;

  // ✅ Upload image to Cloudinary (via express-fileupload)
  if (req.files && req.files.image) {
    try {
      const file = req.files.image;
      console.log("🟢 Received image:", file.name);

      const uploadResponse = await cloudinary.uploader.upload(file.tempFilePath, {
        folder: "tickets",
      });

      console.log("✅ Cloudinary upload success:", uploadResponse.secure_url);
      imageUrl = uploadResponse.secure_url;
    } catch (error) {
      console.error("❌ Cloudinary upload failed:", error.message);
      return next(new ErrorHandler("Image upload failed", 500));
    }
  } else {
    console.log("⚠️ No image provided for ticket");
  }

  // ✅ Save ticket in DB
  const ticket = await Ticket.create({
    issue,
    location,
    description,
    addedDate,
    image: imageUrl,
    createdBy: req.user._id,
  });

  console.log("🎫 Ticket created successfully:", ticket._id);

  res.status(201).json({
    success: true,
    message: "Ticket generated successfully",
    ticket,
  });
});



// ✅ DELETE TICKET
export const deleteTicket = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const ticket = await Ticket.findById(id);

  if (!ticket) return next(new ErrorHandler("Ticket not found", 404));

  await ticket.deleteOne();

  res.status(200).json({
    success: true,
    message: "Ticket deleted successfully",
  });
});



// ✅ UPDATE TICKET STATUS (Admin & Staff)
export const updateTicketStatus = catchAsyncErrors(async (req, res, next) => {
  const { ticketId } = req.params;
  const { status } = req.body;

  if (!status) return next(new ErrorHandler("Status is required", 400));

  const ticket = await Ticket.findById(ticketId).populate("createdBy");
  if (!ticket) return next(new ErrorHandler("Ticket not found", 404));

  // --- Admin Logic ---
  if (req.user.role === "Admin") {
    ticket.status = status;
    await ticket.save();
    console.log(`🟢 Admin updated status to ${status} for ticket ${ticketId}`);
    return res.status(200).json({ success: true, message: "Ticket status updated by Admin", ticket });
  }

  // --- Staff Logic ---
  if (req.user.role === "Staff") {
    if (ticket.assignedTo?.toString() !== req.user._id.toString()) {
      return next(new ErrorHandler("Not authorized to update this ticket", 403));
    }

    ticket.status = status;
    await ticket.save();

    if (status === "RESOLVED" && ticket.createdBy?.email) {
      try {
        await sendEmail({
          email: ticket.createdBy.email,
          subject: "✅ Your Ticket Has Been Resolved!",
          message: `
            <div style="font-family: Arial, sans-serif; padding: 16px;">
              <h2 style="color: #003366;">Hello ${ticket.createdBy.name || "User"},</h2>
              <p>Your reported issue <strong>"${ticket.issue}"</strong> has been marked as <b>RESOLVED</b>.</p>
              <p><b>Location:</b> ${ticket.location}</p>
              <p><b>Description:</b> ${ticket.description}</p>
              <br/>
              <p>Thank you for reporting the issue through Nagar-Saarthi. We appreciate your patience.</p>
              <p>– The Nagar-Saarthi Team</p>
            </div>
          `,
        });
        console.log(`📧 Email sent to ${ticket.createdBy.email}`);
      } catch (error) {
        console.error("❌ Failed to send resolution email:", error.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Ticket marked as completed",
      ticket,
    });
  }

  return next(new ErrorHandler("Role not authorized", 403));
});



// ✅ GET ALL TICKETS
export const getAllTickets = catchAsyncErrors(async (req, res, next) => {
  const tickets = await Ticket.find();
  res.status(200).json({ success: true, tickets });
});



// ✅ GET MY TICKETS
export const getMyTickets = async (req, res) => {
  try {
    const myTickets = await Ticket.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 })
      .populate("assignedTo", "name email");

    res.status(200).json(myTickets);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user tickets", error });
  }
};


export const markTicketAsCompleted = catchAsyncErrors(async (req, res, next) => {
  const { ticketId } = req.params;
  const staff = req.user; // logged-in staff user

  const ticket = await Ticket.findById(ticketId).populate("assignedTo");
  if (!ticket) return next(new ErrorHandler("Ticket not found", 404));

  if (!staff || !ticket.assignedTo || staff._id.toString() !== ticket.assignedTo._id.toString()) {
    return next(new ErrorHandler("Unauthorized action", 403));
  }

  // ✅ Update ticket status
  ticket.status = "PENDING_VERIFICATION";
  await ticket.save();

  // ✅ Find admin email
  const admin = await User.findOne({ role: "Admin" });
  if (!admin) return next(new ErrorHandler("Admin not found", 404));

  // ✅ Send notification email to Admin
  try {
    const subject = "🛠️ Ticket Awaiting Verification";
    const message = `
Dear ${admin.name},

The staff member ${staff.name} has marked the following ticket as completed:

🧾 Issue: ${ticket.issue}
📅 Assigned Date: ${ticket.createdAt.toLocaleDateString()}
✅ Current Status: Pending Verification

Please verify and close this ticket in the system.

~ Nagar Saarthi System
    `;
    await sendEmail({
      email: admin.email,
      subject,
      message,
    });
  } catch (err) {
    console.error("❌ Email sending failed:", err.message);
  }

  res.status(200).json({
    success: true,
    message: "Ticket marked as completed and admin notified.",
  });
});
