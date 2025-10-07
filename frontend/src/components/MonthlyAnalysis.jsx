import React, { useState } from "react";
import axios from "axios";

export default function MonthlyAnalysis() {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await axios.get(`/api/v1/analysis/monthly-data`, {
      params: { month, year },
    });
    setData(res.data.data);
  };

  const downloadPDF = () => {
    window.open(
      `/api/v1/analysis/download-pdf?month=${month}&year=${year}`,
      "_blank"
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Monthly Complaint Analysis
      </h2>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <label>Month:</label>
        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          style={{ marginLeft: "5px", padding: "5px" }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {new Date(0, i).toLocaleString("default", { month: "long" })}
            </option>
          ))}
        </select>

        <label style={{ marginLeft: "10px" }}>Year:</label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          style={{ width: "100px", marginLeft: "5px", padding: "5px" }}
        />

        <button
          style={{
            marginLeft: "10px",
            padding: "6px 12px",
            cursor: "pointer",
            backgroundColor: "#007BFF",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
          }}
          onClick={fetchData}
        >
          Show Analysis
        </button>
        <button
          style={{
            marginLeft: "10px",
            padding: "6px 12px",
            cursor: "pointer",
            backgroundColor: "#28A745",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
          }}
          onClick={downloadPDF}
        >
          Download PDF
        </button>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            margin: "0 auto",
            borderCollapse: "collapse",
            width: "80%",
            minWidth: "600px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <th style={thStyle}>Locality</th>
              <th style={thStyle}>Total</th>
              <th style={thStyle}>Open</th>
              <th style={thStyle}>In Progress</th>
              <th style={thStyle}>Resolved</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((stat) => (
                <tr key={stat._id} style={{ textAlign: "center" }}>
                  <td style={tdStyle}>{stat._id}</td>
                  <td style={tdStyle}>{stat.total}</td>
                  <td style={tdStyle}>{stat.open_count}</td>
                  <td style={tdStyle}>{stat.inprogress_count}</td>
                  <td style={tdStyle}>{stat.resolved_count}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "12px" }}>
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- Reusable Styles ---
const thStyle = {
  padding: "10px 15px",
  border: "1px solid #ddd",
  textAlign: "center",
  fontWeight: "bold",
};

const tdStyle = {
  padding: "8px 15px",
  border: "1px solid #ddd",
  textAlign: "center",
};
