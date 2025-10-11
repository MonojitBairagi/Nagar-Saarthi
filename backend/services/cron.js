import cron from "node-cron";
import { Assign } from "../models/assignModel.js";
import { User } from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";

cron.schedule("*/5 * * * *", async () => { // every 5 minutes
  const now = new Date();

  const overdueAssignments = await Assign.find({
    dueDate: { $lt: now },
    completeDate: null,
    overdueNotified: false,
  }).populate("ticket").populate("user.id");

  const admin = await User.findOne({ role: "Admin" });

  for (const assign of overdueAssignments) {
    try {
      // Notify staff
      await sendEmail({
        email: assign.user.email,
        subject: "⚠️ Ticket Overdue Notification",
        message: `
          Hello ${assign.user.name},

          The ticket "${assign.ticket.issue}" assigned to you is now overdue.

          Due Date: ${assign.dueDate.toLocaleString()}

          Please take immediate action.
        `,
      });

      // Notify admin
      if (admin) {
        await sendEmail({
          email: admin.email,
          subject: "⚠️ Staff Ticket Overdue",
          message: `
            Hello ${admin.name},

            The ticket "${assign.ticket.issue}" assigned to ${assign.user.name} is overdue.

            Due Date: ${assign.dueDate.toLocaleString()}
          `,
        });
      }

      // Mark as notified
      assign.overdueNotified = true;
      await assign.save();

    } catch (err) {
      console.error("Failed to send overdue email:", err.message);
    }
  }
});
