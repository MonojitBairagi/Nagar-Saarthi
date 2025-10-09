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
    return (
      <div className="flex justify-center items-center p-10">
        <span className="loading loading-spinner text-primary"></span>
        <span className="ml-4">Loading heatmap...</span>
      </div>
    );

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

  const cellWidth = Math.min(
    Math.max(80, window.innerWidth / xLabels.length - 20),
    150
  );

  return (
    <div className="p-6">
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          {/* Title */}
          <h3 className="text-xl font-bold text-center mb-4">
            Complaint Density by Locality
          </h3>

          {/* Heatmap */}
          <div className="overflow-x-auto">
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
                  color: "inherit",
                })}
                cellStyle={(background, value) => ({
                  background: getCellColor(value),
                  color: value / maxComplaints > 0.5 ? "white" : "black",
                  fontWeight: "bold",
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "0.5rem",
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
          <div className="flex justify-center items-center mt-6 gap-4 flex-wrap">
            <span className="text-sm font-medium">Low</span>
            <div className="flex h-5">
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
            <span className="text-sm font-medium">High</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintHeatMap;
