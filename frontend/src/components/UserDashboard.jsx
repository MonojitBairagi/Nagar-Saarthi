import React, { useState, useEffect } from "react";
import bookIcon from "../assets/book-square.png";
import returnIcon from "../assets/redo.png";
import browseIcon from "../assets/pointing.png";
import logo from "../assets/logo.png";
import { Pie } from "react-chartjs-2";
import { useSelector } from "react-redux";
import Header from "../layout/Header";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const UserDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { tickets = [] } = useSelector((state) => state.ticket);

  const [totalGenerated, setTotalGenerated] = useState(0);
  const [totalSolved, setTotalSolved] = useState(0);

  // Calculate total tickets and solved tickets
  useEffect(() => {
    const userTickets = tickets.filter((t) => t.createdBy === user._id);
    setTotalGenerated(userTickets.length);

    const solvedTickets = userTickets.filter((t) => t.status === "RESOLVED");
    setTotalSolved(solvedTickets.length);
  }, [tickets, user]);

  // Pie chart data
  const data = {
    labels: ["Generated Tickets", "Solved Tickets"],
    datasets: [
      {
        data: [totalGenerated, totalSolved],
        backgroundColor: ["#3B82F6", "#16A34A"],
        hoverBackgroundColor: ["#2563EB", "#15803D"],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: { font: { size: 14 }, color: "#4B5563" },
      },
    },
    cutout: "40%",
    animation: { animateScale: true, animateRotate: true },
  };

  return (
    <main className="relative flex-1 p-6 pt-28 bg-base-200 min-h-screen text-base-content">
      <Header />

      <div className="flex flex-col xl:flex-row gap-8">
        {/* LEFT SECTION */}
        <div className="flex-[4] flex flex-col gap-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Generated Tickets Card */}
            <div className="card bg-gradient-to-br from-blue-500 to-blue-700 shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 rounded-2xl border border-blue-300">
              <div className="card-body flex items-center gap-4">
                <div className="avatar">
                  <div className="w-16 h-16 rounded-full bg-base-300 flex justify-center items-center shadow-md">
                    <img src={bookIcon} alt="generated-icon" />
                  </div>
                </div>
                <div>
                  <h2 className="card-title text-xl font-bold text-white">
                    Generated Tickets
                  </h2>
                  <p className="text-lg text-white/90">{totalGenerated}</p>
                </div>
              </div>
            </div>

            {/* Solved Tickets Card */}
            <div className="card bg-gradient-to-br from-green-400 to-green-600 shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 rounded-2xl border border-green-300">
              <div className="card-body flex items-center gap-4">
                <div className="avatar">
                  <div className="w-16 h-16 rounded-full bg-base-300 flex justify-center items-center shadow-md">
                    <img src={returnIcon} alt="solved-icon" />
                  </div>
                </div>
                <div>
                  <h2 className="card-title text-xl font-bold text-white">
                    Solved Tickets
                  </h2>
                  <p className="text-lg text-white/90">{totalSolved}</p>
                </div>
              </div>
            </div>

            {/* Browse Tickets Card */}
            <div className="card bg-base-100 shadow-lg border border-base-300 hover:shadow-2xl transition-all duration-300 rounded-2xl">
              <div className="card-body flex items-center gap-4">
                <div className="avatar">
                  <div className="w-14 h-14 rounded-full bg-base-300 flex justify-center items-center shadow-md">
                    <img src={browseIcon} alt="browse-icon" />
                  </div>
                </div>
                <h2 className="card-title text-lg font-bold">
                  Browse Tickets Inventory
                </h2>
              </div>
            </div>

            {/* Logo Card */}
            <div className="flex items-center justify-center p-4 bg-base-100 shadow-lg rounded-2xl border border-base-300">
              <img
                src={logo}
                alt="logo"
                className="w-auto max-h-28 object-contain"
              />
            </div>
          </div>

          {/* Quote Card */}
          <div className="card bg-base-100 shadow-xl p-6 rounded-2xl border border-base-300">
            <h4 className="text-lg font-semibold text-center text-gray-700">
              ✨🏙️ As the Rig Veda proclaims — “संगच्छध्वं संवदध्वं” — Let us walk
              together, speak together, and act with one mind. 💬🤝 Nagar Saarthi
              is your companion in building a harmonious city. 🌸🌿
            </h4>
            <p className="text-sm text-gray-500 text-right mt-4">
              ~ NagarSaarthi Team
            </p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex-[2] flex flex-col items-center gap-10 xl:gap-16">
          {/* Pie Chart Card */}
          <div className="card bg-base-100 shadow-2xl p-6 w-full max-w-[400px] rounded-2xl border border-base-300">
            <h3 className="text-2xl font-bold text-center mb-4">
              Tickets Overview
            </h3>
            <Pie data={data} options={options} />
          </div>

          {/* Legend Card */}
          <div className="card bg-base-100 shadow-lg p-6 flex flex-col items-center gap-6 w-full max-w-[400px] rounded-2xl border border-base-300">
            <img src={logo} alt="logo" className="w-20 h-20" />
            <div className="divider"></div>
            <div className="flex flex-col gap-4 text-base-content">
              <p className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-blue-500"></span>
                Generated Tickets
              </p>
              <p className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-green-400"></span>
                Solved Tickets
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default UserDashboard;
