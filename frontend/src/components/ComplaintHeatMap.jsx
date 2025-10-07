import React, { useEffect, useState } from "react";
import HeatMap from "react-heatmap-grid";

const ComplaintHeatMap = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/v1/heatmap/fetch-value");
        const json = await res.json();
        setData(json.data || []);
      } catch (error) {
        console.error("Error fetching heatmap data:", error);
      }
    };
    fetchData();
  }, []);

  if (data.length === 0)
    return <p style={{ textAlign: "center" }}>Loading heatmap...</p>;

  const xLabels = data.map((d) => d.name);
  const yLabels = ["Complaints"];
  const complaintValues = data.map((d) => d.complaints);
  const maxComplaints = Math.max(...complaintValues);

  const getCellColor = (value) => {
    const ratio = value / maxComplaints;
    const red = Math.floor(255 * ratio);
    const green = Math.floor(255 * (1 - ratio));
    return `rgba(${red}, ${green}, 0, 0.8)`;
  };

  // Dynamically calculate cell width
  const cellWidth = Math.min(
    Math.max(80, window.innerWidth / xLabels.length - 20),
    150
  );

  return (
    <div style={{ width: "100%", padding: "20px", boxSizing: "border-box" }}>
      <h3
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "1.6rem",
        }}
      >
        Complaint Density by Locality
      </h3>

      {/* Scroll container */}
      <div style={{ overflowX: "auto" }}>
        <div
          style={{
            minWidth: `${xLabels.length * cellWidth}px`,
            display: "inline-block",
          }}
        >
          <HeatMap
            xLabels={xLabels}
            yLabels={yLabels}
            data={[complaintValues]}
            squares
            height={80}
            xLabelsStyle={() => ({
              fontSize: "14px",
              whiteSpace: "nowrap",
              padding: "5px",
            })}
            cellStyle={(background, value) => ({
              background: getCellColor(value),
              color: value / maxComplaints > 0.5 ? "white" : "black",
              fontWeight: "bold",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "6px",
              width: `${cellWidth}px`,
              height: "80px",
              transition: "all 0.3s ease",
            })}
            cellRender={(value) => value}
            title={(x) => `${xLabels[x]}: ${complaintValues[x]} complaints`}
          />
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        <span style={{ marginRight: "10px" }}>Low</span>
        <div style={{ display: "flex", height: "20px" }}>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              style={{
                width: "20px",
                background: getCellColor((i / 20) * maxComplaints),
              }}
            />
          ))}
        </div>
        <span style={{ marginLeft: "10px" }}>High</span>
      </div>
    </div>
  );
};

export default ComplaintHeatMap;
