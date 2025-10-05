import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import { Ticket } from "../models/ticketModel.js";
import { User } from "../models/userModel.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import cloudinary from "../config/cloudinary.js";


// export const addBook = catchAsyncErrors(async (req, res, next) => {
//   const { title, author, description, addedDate } = req.body;

//   let bookData = { title, author, description, addedDate };

//     if (req.file) {
//       // Upload to Cloudinary
//       const result = await cloudinary.v2.uploader.upload(req.file.path, {
//         folder: "books",
//       });
//       bookData.image = result.secure_url; // store the Cloudinary URL
//     }

//   if (!title || !author || !description) {
//     return next(new ErrorHandler("All fields are required", 400));
//   }

//   const book = await Book.create({ title, author, description, addedDate});

//   res.status(201).json({
//     success: true,
//     message: "Ticket generated successfully",
//     book,
//   });
// });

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

// controllers/bookController.js
export const updateTicketStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["OPEN", "IN PROGRESS", "RESOLVED"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.ticketId,
      { status },
      { new: true }
    );
    res.status(200).json({ success: true, ticket });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tickets created by the logged-in user
// @route   GET /api/books/mytickets
// @access  Private
export const getMyTickets = async (req, res) => {
  try {
    // Find books where createdBy matches the logged-in user
    const myTickets = await Ticket.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 }); // newest first

    res.status(200).json(myTickets);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user tickets", error });
  }
};

