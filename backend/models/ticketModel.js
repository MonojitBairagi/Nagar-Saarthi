import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  issue: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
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
    enum: ["OPEN", "IN PROGRESS", "PENDING_VERIFICATION", "RESOLVED"],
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
  markedByStaff: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  default: null,
},
},
  {
    timestamps:true,
  }
);

export const Ticket = mongoose.model("Ticket", ticketSchema);
