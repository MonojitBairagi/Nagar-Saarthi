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
    window.open(`/api/v1/analysis/download-pdf?month=${month}&year=${year}`, "_blank");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Monthly Complaint Analysis</h2>
      <div>
        <label>Month:</label>
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={i + 1}>{new Date(0, i).toLocaleString("default", { month: "long" })}</option>
          ))}
        </select>

        <label style={{ marginLeft: "10px" }}>Year:</label>
        <input type="number" value={year} onChange={(e) => setYear(e.target.value)} />

        <button style={{ marginLeft: "10px" }} onClick={fetchData}>Show Analysis</button>
        <button style={{ marginLeft: "10px" }} onClick={downloadPDF}>Download PDF</button>
      </div>

      <table border="1" style={{ marginTop: "20px", borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Locality</th>
            <th>Total</th>
            <th>Open</th>
            <th>In Progress</th>
            <th>Resolved</th>
          </tr>
        </thead>
        <tbody>
          {data.map((stat) => (
            <tr key={stat._id}>
              <td>{stat._id}</td>
              <td>{stat.total}</td>
              <td>{stat.open_count}</td>
              <td>{stat.inprogress_count}</td>
              <td>{stat.resolved_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
