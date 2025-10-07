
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

    const doc = new PDFDocument({ size: "A4", margin: 40 });
    let buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => {
      const pdfData = Buffer.concat(buffers);
      res
        .writeHead(200, {
          "Content-Length": Buffer.byteLength(pdfData),
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment;filename=monthly_complaints_${month}_${year}.pdf`,
        })
        .end(pdfData);
    });

    // Title
    doc.fontSize(18).font("Helvetica-Bold").text(`Monthly Complaint Analysis - ${month}/${year}`, {
      align: "center",
    });
    doc.moveDown(1.5);

    // Column setup
    const startX = 50;
    const startY = doc.y;
    const rowHeight = 25;

    const columns = [
      { label: "Locality", key: "_id", width: 160 },
      { label: "Total", key: "total", width: 70 },
      { label: "Open", key: "open_count", width: 80 },
      { label: "In Progress", key: "inprogress_count", width: 100 },
      { label: "Resolved", key: "resolved_count", width: 100 },
    ];

    // Header row background
    doc.rect(startX - 5, startY - 5, 500, rowHeight).fill("#f2f2f2").stroke();

    // Header text
    doc.fillColor("#000").font("Helvetica-Bold").fontSize(12);
    let x = startX;
    columns.forEach((col) => {
      doc.text(col.label, x, startY, { width: col.width, align: "center" });
      x += col.width;
    });

    doc.moveDown();
    let y = startY + rowHeight;

    // Data rows
    doc.font("Helvetica").fontSize(11);
    stats.forEach((row, i) => {
      // Alternate row shading
      if (i % 2 === 0) {
        doc.rect(startX - 5, y - 5, 500, rowHeight).fill("#fafafa").stroke();
      }

      // Draw row text
      let xPos = startX;
      columns.forEach((col) => {
        doc.fillColor("#000").text(String(row[col.key] ?? ""), xPos, y, {
          width: col.width,
          align: "center",
        });
        xPos += col.width;
      });

      y += rowHeight;

      // Page break
      if (y > 750) {
        doc.addPage();
        y = 50;
      }
    });

    doc.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
};


