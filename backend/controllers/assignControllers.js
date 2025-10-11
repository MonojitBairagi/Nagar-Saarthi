import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { Assign } from "../models/assignModel.js";
import { Ticket } from "../models/ticketModel.js";
import { User } from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";

// Controller to get assigned tickets for the currently logged-in staff
export const assignedTickets = catchAsyncErrors(async (req, res, next) => {
  const { assignTickets } = req.user;

  res.status(200).json({
    success: true,
    assignedTickets: assignTickets,
  });
});

export const recordAssignedTicket = catchAsyncErrors(async (req, res, next) => {
  const { ticketId } = req.params;
  const { email } = req.body;

  // ✅ Find ticket
  const ticket = await Ticket.findById(ticketId);
  if (!ticket) return next(new ErrorHandler("Ticket not found.", 404));

  // ✅ Find user (staff)
  const user = await User.findOne({ email });
  if (!user) return next(new ErrorHandler("User not found.", 404));

  // ✅ Prevent duplicate assignment
  const alreadyAssigned = user.assignTickets?.find(
    (b) => b.ticketId.toString() === ticketId && b.returned === false
  );
  if (alreadyAssigned) {
    return next(new ErrorHandler("Ticket already assigned.", 400));
  }

  // ✅ Update ticket status
  ticket.status = "IN PROGRESS";
  ticket.assignedTo = user._id;
  await ticket.save();

  const today = new Date();
  const oneWeekLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

  // ✅ Update user's assigned tickets
  user.assignTickets.push({
    ticketId: ticket._id,
    ticketIssue: ticket.issue,
    assignedDate: today,
    dueDate: oneWeekLater,
    completed: false,
  });
  await user.save();

  // ✅ Record assignment
  await Assign.create({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    ticket: ticket._id,
    borrowDate: today,
    dueDate: oneWeekLater,
  });

  // ✅ Send notification email
  try {
    const subject = "📢 New Ticket Assigned";
    const message = `
      Dear ${user.name},

      You have been assigned a new ticket:
      🧾 Issue: ${ticket.issue}
      📅 Assigned Date: ${today.toLocaleDateString()}
      ⏳ Due Date: ${oneWeekLater.toLocaleDateString()}

      Please make sure to resolve the issue before the due date.

      Regards,
      Nagar Saarthi Admin Team
    `;

    await sendEmail({
      email: user.email,
      subject,
      message,
    });
  } catch (err) {
    console.error("Email failed to send:", err.message);
  }

  // ✅ Send response
  res.status(201).json({
    success: true,
    message: "Assigned ticket recorded successfully and notification sent.",
  });
});





// Controller to fetch all assign records for admin view
export const getAssignedTicketsForAdmin = catchAsyncErrors(async (req, res, next) => {
  const assignedTickets = await Assign.find();

  res.status(200).json({
    success: true,
    assignedTickets, // ✅ Corrected typo from previous version
  });
});



export const completeAssignTicket = catchAsyncErrors(async (req, res, next) => {
  const { ticketId } = req.params;
  const { email } = req.body; // assigned staff email

  // 1️⃣ Find the ticket
  const ticket = await Ticket.findById(ticketId);
  if (!ticket) return next(new ErrorHandler("Ticket not found.", 404));

  // 2️⃣ Mark ticket as RESOLVED
  ticket.status = "RESOLVED";
  await ticket.save();

  // 3️⃣ Update assigned staff's record
  const staffUser = await User.findOne({ email });
  if (!staffUser) return next(new ErrorHandler("Assigned staff not found.", 404));

  const assignedTicket = staffUser.assignTickets.find(
    t => t.ticketId.toString() === ticketId && !t.completed
  );
  if (assignedTicket) {
    assignedTicket.completed = true;
    assignedTicket.completeDate = new Date();
    await staffUser.save();
  }

  // 4️⃣ Update Assign collection
  const assignRecord = await Assign.findOne({
    ticket: ticketId,
    "user.email": email,
    completeDate: null
  });
  if (assignRecord) {
    assignRecord.completeDate = new Date();
    await assignRecord.save();
  }

  // 5️⃣ Send email to ticket creator (issue resolved)
  try {
    const ticketCreator = await User.findById(ticket.createdBy);
    if (ticketCreator) {
      const ticketDate = new Date(ticket.createdAt).toLocaleString();

      await sendEmail({
        email: ticketCreator.email,
        subject: `Your Ticket "${ticket.issue}" has been RESOLVED`,
        message: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #1a73e8;">Ticket Resolved!</h2>
            <p>Hi <strong>${ticketCreator.name}</strong>,</p>
            <p>Your ticket has been marked as <strong style="color: green;">RESOLVED</strong>.</p>

            <h3>Ticket Details:</h3>
            <ul>
              <li><strong>Issue:</strong> ${ticket.issue}</li>
              <li><strong>Date:</strong> ${ticketDate}</li>
              <li><strong>Location:</strong> ${ticket.location}</li>
            </ul>

            ${ticket.image ? `<p><img src="${ticket.image}" alt="Ticket Image" style="max-width: 300px; border-radius: 8px;" /></p>` : ''}

            <p>Thank you for reporting the issue! If you have any further concerns, please contact support.</p>
            <p>— <strong>NagarSaarthi Team</strong></p>
          </div>
        `
      });
    }
  } catch (err) {
    console.error("❌ Failed to send email to ticket creator:", err);
  }

  // 6️⃣ Send email to staff (assignment verified)
  try {
    if (staffUser) {
      const completeDate = new Date(assignedTicket?.completeDate || Date.now()).toLocaleString();

      await sendEmail({
        email: staffUser.email,
        subject: `Your work on Ticket "${ticket.issue}" has been VERIFIED`,
        message: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #1a73e8;">Assignment Verified!</h2>
            <p>Hi <strong>${staffUser.name}</strong>,</p>
            <p>Your assignment for the ticket "<strong>${ticket.issue}</strong>" has been successfully verified.</p>

            <h3>Assignment Details:</h3>
            <ul>
              <li><strong>Issue:</strong> ${ticket.issue}</li>
              <li><strong>Completed On:</strong> ${completeDate}</li>
              <li><strong>Location:</strong> ${ticket.location}</li>
            </ul>

            ${ticket.image ? `<p><img src="${ticket.image}" alt="Ticket Image" style="max-width: 300px; border-radius: 8px;" /></p>` : ''}

            <p>Thank you for resolving the issue promptly!</p>
            <p>— <strong>NagarSaarthi Team</strong></p>
          </div>
        `
      });
    }
  } catch (err) {
    console.error("❌ Failed to send email to staff:", err);
  }

  // 7️⃣ Respond to frontend
  res.status(200).json({ success: true, message: "Ticket marked as completed and emails sent to ticket creator and staff" });
});

















