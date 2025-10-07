import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { Assign } from "../models/assignModel.js";
import { Ticket } from "../models/ticketModel.js";
import { User } from "../models/userModel.js";

// Controller to get assigned tickets for the currently logged-in staff
export const assignedTickets = catchAsyncErrors(async (req, res, next) => {
  const { assignTickets } = req.user;

  res.status(200).json({
    success: true,
    assignedTickets: assignTickets,
  });
});

// Controller to record a assigned ticket for a user(staff)
export const recordAssignedTicket = catchAsyncErrors(async (req, res, next) => {
  const { ticketId } = req.params;
  const { email } = req.body;

  const ticket = await Ticket.findById(ticketId);
  if (!ticket) return next(new ErrorHandler("Ticket not found.", 404));

  const user = await User.findOne({ email });
  if (!user) return next(new ErrorHandler("User not found.", 404));

  const alreadyAssigned = user.assignTickets?.find(
    (b) => b.ticketId.toString() === ticketId && b.returned === false
  );
  if (alreadyAssigned) {
    return next(new ErrorHandler("Ticket already assigned.", 400));
  }

  // Update ticket status
  ticket.status = "IN PROGRESS";
  ticket.assignedTo = req.body.assignedTo; //TO BE COMPLETED
  await ticket.save();

  const today = new Date();
  const oneWeekLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

  // Update user's assignTickets list
  user.assignTickets.push({
    ticketId: ticket._id,
    ticketIssue: ticket.issue,
    assignedDate: today,
    dueDate: oneWeekLater,
    completed: false,
  });
  await user.save();

  // Create a record in the assign collection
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

  res.status(201).json({
    success: true,
    message: "Assigned ticket recorded successfully.",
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
  const { email } = req.body;

  const ticket = await Ticket.findById(ticketId);
  if (!ticket) return next(new ErrorHandler("Ticket not found.", 404));

  // Mark Ticket as resolved
  ticket.status = "RESOLVED";
  await ticket.save();

  // Update user's assigned tickets
  const user = await User.findOne({ email });
  if (!user) return next(new ErrorHandler("User not found.", 404));

  const assignedTicket = user.assignTickets.find(
    t => t.ticketId.toString() === ticketId && !t.completed
  );
  if (assignedTicket) {
    assignedTicket.completed = true;
    assignedTicket.completeDate = new Date();
    await user.save();
  }

  // Update Assign collection
  const assignRecord = await Assign.findOne({
    ticket: ticketId,
    "user.email": email,
    completeDate: null
  });

  if (assignRecord) {
    assignRecord.completeDate = new Date();
    await assignRecord.save();
  }

  res.status(200).json({ success: true, message: "Ticket marked as completed" });
});