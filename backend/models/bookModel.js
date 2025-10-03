import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  author: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true, 
  },
  addedDate:{
    type:Date,
    default: Date.now,
  },
  image:{
    type: String
  },
  status:{
    type: String,
    enum: ["OPEN", "IN PROGRESS", "RESOLVED"],
    default: "OPEN",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // reference to the user who created this ticket
    required: true,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // reference to a staff member (optional at creation)
    default: null,
  },
},
  {
    timestamps:true,
  }
);

export const Book = mongoose.model("Book", bookSchema);
