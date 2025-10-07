import mongoose from "mongoose";
import { Ticket } from '../models/ticketModel.js';

export const getComplaintCountsByLocation = async (req,res) => {
  try {
    const result = await Ticket.aggregate([
      {
        $group: {
          _id: "$location",              // group by location
          complaints: { $sum: 1 }        // count tickets
        }
      },
      {
        $project: {
          _id: 0,                        // remove _id
          name: "$_id",                  // rename to name
          complaints: 1                  // keep complaints
        }
      }
    ]);

    console.log(result);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
}

