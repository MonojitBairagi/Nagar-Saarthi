import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import { Ticket } from "../models/ticketModel.js";
import { User } from "../models/userModel.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import cloudinary from "../config/cloudinary.js";

export const addTicket = catchAsyncErrors(async (req, res, next) => {
  const { issue, location, description, addedDate } = req.body;

  if (!issue || !location || !description) {
    return next(new ErrorHandler("All fields are required", 400));
  }

  let ticketData = { 
    issue, 
    location, 
    description, 
    addedDate,
    createdBy: req.user._id // record who added the ticket
  };

  if (req.file) {
    // Upload to Cloudinary
    const result = await cloudinary.v2.uploader.upload(req.file.path, {
      folder: "tickets",
    });
    ticketData.ticketImage = result.secure_url; // store the Cloudinary URL
  }

  const ticket = await Ticket.create(ticketData); // include bookImage and createdBy

  res.status(201).json({
    success: true,
    message: "Ticket generated successfully",
    ticket,
  });
});



export const deleteTicket = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;

  const ticket = await Ticket.findById(id);

  if (!ticket) {
    return next(new ErrorHandler("Ticket not found", 404));
  }

  await ticket.deleteOne();

  res.status(200).json({
    success: true,
    message: "Ticket deleted successfully",
  });
});


export const getAllTickets = catchAsyncErrors(async (req, res, next) => {
  const tickets = await Ticket.find();

  res.status(200).json({
    success: true,
    tickets,
  });
});

export const updateTicketStatus = catchAsyncErrors(async (req, res, next) => {
  const { ticketId } = req.params;
  const { status } = req.body;

  if (!status) return next(new ErrorHandler("Status is required", 400));

  const ticket = await Ticket.findById(ticketId);
  if (!ticket) return next(new ErrorHandler("Ticket not found", 404));

  // Admin can update any ticket
  if (req.user.role === "Admin") {
    ticket.status = status;
    await ticket.save();
    return res.status(200).json({ success: true, message: "Ticket status updated", ticket });
  }

  // Staff can only update their own assigned tickets
  if (req.user.role === "Staff") {
    ticket.status = status;
    await ticket.save();
    return res.status(200).json({ success: true, message: "Ticket marked as completed", ticket });
  }

  return next(new ErrorHandler("Role not authorized", 403));
});



export const getMyTickets = async (req, res) => {
  try {
    // Find books where createdBy matches the logged-in user
    const myTickets = await Ticket.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 }).populate("assignedTo", "name email");// newest first

    res.status(200).json(myTickets);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user tickets", error });
  }
};

