import React, { useState } from "react";
import axios from "axios";

export default function MonthlyAnalysis() {
  const [month, setMonth] = useState(new Date().getMonth() + 1); // current month
  const [year, setYear] = useState(new Date().getFullYear()); // current year
  const [data, setData] = useState([]); // fetched analysis data

  // Fetch monthly complaint analysis from backend
  const fetchData = async () => {
    try {
      const res = await axios.get(`/api/v1/analysis/monthly-data`, {
        params: { month, year },
      });
      setData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Open PDF of the monthly analysis in new tab
  const downloadPDF = () => {
    window.open(
      `/api/v1/analysis/download-pdf?month=${month}&year=${year}`,
      "_blank"
    );
  };

  return (
    <div className="container mx-auto p-6">
      {/* Title */}
      <h2 className="text-2xl font-bold text-center mb-6">
        Monthly Complaint Analysis
      </h2>

      {/* Controls: Month & Year selection, action buttons */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Month</span>
          </label>
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="select select-bordered w-full max-w-xs"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(0, i).toLocaleString("default", { month: "long" })}
              </option>
            ))}
          </select>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Year</span>
          </label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="input input-bordered w-full max-w-xs"
          />
        </div>

        <div className="flex gap-2 mt-2 md:mt-0">
          <button className="btn btn-primary" onClick={fetchData}>
            Show Analysis
          </button>
          <button className="btn btn-success" onClick={downloadPDF}>
            Download PDF
          </button>
        </div>
      </div>

      {/* Table displaying complaint statistics per locality */}
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full bg-base-100">
          <thead className="bg-primary text-primary-content">
            <tr>
              <th>Locality</th>
              <th>Total</th>
              <th>Open</th>
              <th>In Progress</th>
              <th>Resolved</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((stat) => (
                <tr key={stat._id} className="hover:bg-base-200">
                  <td>{stat._id}</td>
                  <td>{stat.total}</td>
                  <td>{stat.open_count}</td>
                  <td>{stat.inprogress_count}</td>
                  <td>{stat.resolved_count}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-4">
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
