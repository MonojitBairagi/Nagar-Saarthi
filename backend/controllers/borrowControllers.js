import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { Borrow } from "../models/borrowModel.js";
import { Ticket } from "../models/ticketModel.js";
import { User } from "../models/userModel.js";
import { calculateFine } from "../utils/calculateFine.js"; // ✅ New import

// Controller to get borrowed books for the currently logged-in user
export const borrowedTickets = catchAsyncErrors(async (req, res, next) => {
  const { borrowTickets } = req.user;

  res.status(200).json({
    success: true,
    borrowedTickets: borrowTickets,
  });
});

// Controller to record a borrowed book for a user
export const recordBorrowedTicket = catchAsyncErrors(async (req, res, next) => {
  const { ticketId } = req.params;
  const { email } = req.body;

  const ticket = await Ticket.findById(ticketId);
  if (!ticket) return next(new ErrorHandler("Ticket not found.", 404));

  const user = await User.findOne({ email });
  if (!user) return next(new ErrorHandler("User not found.", 404));

  if (ticket.quantity === 0) {
    return next(new ErrorHandler("Ticket not available.", 400));
  }

  const alreadyBorrowed = user.borrowTickets?.find(
    (b) => b.ticketId.toString() === ticketId && b.returned === false
  );
  if (alreadyBorrowed) {
    return next(new ErrorHandler("Ticket already borrowed.", 400));
  }

  // Update book availability
  ticket.quantity -= 1;
  ticket.availability = ticket.quantity > 0;
  await ticket.save();

  const today = new Date();
  const oneWeekLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

  // Update user's borrowBooks list
  user.borrowTickets.push({
    ticketId: ticket._id,
    ticketIssue: ticket.issue,
    borrowedDate: today,
    dueDate: oneWeekLater,
    returned: false,
  });
  await user.save();

  // Create a record in the borrow collection
  await Borrow.create({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    ticket: ticket._id,
    price: book.price,
    borrowDate: today,
    dueDate: oneWeekLater,
  });

  res.status(201).json({
    success: true,
    message: "Borrowed ticket recorded successfully.",
  });
});

// Controller to fetch all borrow records for admin view
export const getBorrowedTicketsForAdmin = catchAsyncErrors(async (req, res, next) => {
  const borrowedTickets = await Borrow.find();

  res.status(200).json({
    success: true,
    borrowedTickets, // ✅ Corrected typo from previous version
  });
});

// Controller to return a borrowed book
export const returnBorrowTicket = catchAsyncErrors(async (req, res, next) => {
  const { ticketId } = req.params;
  const { email } = req.body;

  const ticket = await Ticket.findById(ticketId);
  if (!ticket) {
    return next(new ErrorHandler("Ticket not found.", 404));
  }

  const user = await User.findOne({ email, accountVerified: true });
  if (!user) {
    return next(new ErrorHandler("User not found.", 404));
  }

  const borrowedTicket = user.borrowTickets.find(
    (b) => b.ticketId.toString() === ticketId && b.returned === false
  );

  if (!borrowedTicket) {
    return next(new ErrorHandler("Ticket was not borrowed or already returned.", 400));
  }

  // Mark book as returned in user document
  borrowedTicket.returned = true;
  borrowedTicket.returnedDate = new Date();
  await user.save();

  // Update book quantity
  ticket.quantity += 1;
  ticket.availability = ticket.quantity > 0;
  await ticket.save();

  // Update borrow record and calculate fine if overdue
  const borrow = await Borrow.findOne({
    ticket: ticketId,
    "user.email": email,
    returnDate: null,
  });

  let fine = 0;
  if (borrow) {
    borrow.returnDate = new Date();
    fine = calculateFine(borrow.dueDate);
    borrow.fine = fine;
    await borrow.save();
  }

  res.status(200).json({
    success: true,
    message: fine > 0
      ? `Ticket returned successfully. A fine of ₹${fine} has been applied.`
      : "Ticket returned successfully.",
  });
});

