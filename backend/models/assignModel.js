import mongoose from "mongoose";

const assignSchema = new mongoose.Schema({
  user: {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
  },
  // price: {
  //   type: Number,
  //   required: true,
  // },
  ticket: {
    
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
      required: true,
    
  },
  addedDate: {
    type: Date,
    default: Date.now,
  },
  dueDate: {
    type: Date,
    required: true,
  },
completeDate:{
    type: Date,
    //required:true
    default: null,
    },
  // notified:{
  //   type:Boolean,
  //   default:false
  // },


  
}, { timestamps: true });

export const Assign = mongoose.model("Assign", assignSchema);
