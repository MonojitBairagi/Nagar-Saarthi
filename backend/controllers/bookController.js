import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import { Book } from "../models/bookModel.js";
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

export const addBook = catchAsyncErrors(async (req, res, next) => {
  const { title, author, description, addedDate } = req.body;

  if (!title || !author || !description) {
    return next(new ErrorHandler("All fields are required", 400));
  }

  let bookData = { 
    title, 
    author, 
    description, 
    addedDate,
    createdBy: req.user._id // record who added the ticket
  };

  if (req.file) {
    // Upload to Cloudinary
    const result = await cloudinary.v2.uploader.upload(req.file.path, {
      folder: "books",
    });
    bookData.bookImage = result.secure_url; // store the Cloudinary URL
  }

  const book = await Book.create(bookData); // include bookImage and createdBy

  res.status(201).json({
    success: true,
    message: "Ticket generated successfully",
    book,
  });
});



export const deleteBook = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;

  const book = await Book.findById(id);

  if (!book) {
    return next(new ErrorHandler("Book not found", 404));
  }

  await book.deleteOne();

  res.status(200).json({
    success: true,
    message: "Book deleted successfully",
  });
});


export const getAllBooks = catchAsyncErrors(async (req, res, next) => {
  const books = await Book.find();

  res.status(200).json({
    success: true,
    books,
  });
});

// controllers/bookController.js
export const updateBookStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["OPEN", "IN PROGRESS", "RESOLVED"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }
    const book = await Book.findByIdAndUpdate(
      req.params.bookId,
      { status },
      { new: true }
    );
    res.status(200).json({ success: true, book });
  } catch (error) {
    next(error);
  }
};
