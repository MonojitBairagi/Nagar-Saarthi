
import { Ticket } from "../models/ticketModel.js";
import PDFDocument from "pdfkit";



export const monthlyAnalysis= async (req, res) => {
  try {
    const { month, year } = req.query;
    const monthInt = parseInt(month);
    const yearInt = parseInt(year);

    const stats = await Ticket.aggregate([
      {
        $match: {
          addedDate: {
            $gte: new Date(yearInt, monthInt - 1, 1),
            $lt: new Date(yearInt, monthInt, 1),
          },
        },
      },
      {
        $group: {
          _id: "$location",
          total: { $sum: 1 },
          open_count: { $sum: { $cond: [{ $eq: ["$status", "OPEN"] }, 1, 0] } },
          inprogress_count: { $sum: { $cond: [{ $eq: ["$status", "IN PROGRESS"] }, 1, 0] } },
          resolved_count: { $sum: { $cond: [{ $eq: ["$status", "RESOLVED"] }, 1, 0] } },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({ data: stats });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
}

export const pdfDownload=async (req, res) => {
  try {
    const { month, year } = req.query;
    const monthInt = parseInt(month);
    const yearInt = parseInt(year);

    const stats = await Ticket.aggregate([
      {
        $match: {
          addedDate: {
            $gte: new Date(yearInt, monthInt - 1, 1),
            $lt: new Date(yearInt, monthInt, 1),
          },
        },
      },
      {
        $group: {
          _id: "$location",
          total: { $sum: 1 },
          open_count: { $sum: { $cond: [{ $eq: ["$status", "OPEN"] }, 1, 0] } },
          inprogress_count: { $sum: { $cond: [{ $eq: ["$status", "IN PROGRESS"] }, 1, 0] } },
          resolved_count: { $sum: { $cond: [{ $eq: ["$status", "RESOLVED"] }, 1, 0] } },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const doc = new PDFDocument({ size: "A4", margin: 50 });
    let buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => {
      let pdfData = Buffer.concat(buffers);
      res
        .writeHead(200, {
          "Content-Length": Buffer.byteLength(pdfData),
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment;filename=monthly_complaints_${month}_${year}.pdf`,
        })
        .end(pdfData);
    });

    doc.fontSize(20).text(`Monthly Complaint Analysis - ${month}/${year}`, { align: "center" });
    doc.moveDown();

    // Table header
    doc.fontSize(12);
    doc.text("Locality", 50, doc.y, { continued: true, width: 120 });
    doc.text("Total", 170, doc.y, { continued: true, width: 50 });
    doc.text("Open", 220, doc.y, { continued: true, width: 50 });
    doc.text("In Progress", 270, doc.y, { continued: true, width: 70 });
    doc.text("Resolved", 340, doc.y, { width: 60 });
    doc.moveDown();

    stats.forEach((stat) => {
      doc.text(stat._id, 50, doc.y, { continued: true, width: 120 });
      doc.text(stat.total.toString(), 170, doc.y, { continued: true, width: 50 });
      doc.text(stat.open_count.toString(), 220, doc.y, { continued: true, width: 50 });
      doc.text(stat.inprogress_count.toString(), 270, doc.y, { continued: true, width: 70 });
      doc.text(stat.resolved_count.toString(), 340, doc.y, { width: 60 });
      doc.moveDown();
    });

    doc.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
};


