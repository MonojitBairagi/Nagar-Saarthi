import React, { useState, useEffect } from "react";
import returnIcon from "../assets/redo.png";
import browseIcon from "../assets/pointing.png";
import bookIcon from "../assets/book-square.png";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement,
} from "chart.js";
import logo from "../assets/logo.png";
import { useSelector } from "react-redux";
import Header from "../layout/Header";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement
);

const UserDashboard = () => {
  const { userAssignedTickets = [] } = useSelector((state) => state.assign) || {};

  const [totalAssignedTickets, setTotalAssignedTickets] = useState(0);
  const [totalCompletedTickets, setTotalCompletedTickets] = useState(0);

  useEffect(() => {
    setTotalAssignedTickets(userAssignedTickets.filter((ticket) => !ticket.completed).length);
    setTotalCompletedTickets(userAssignedTickets.filter((ticket) => ticket.completed).length);
  }, [userAssignedTickets]);

  const data = {
    labels: ["Assigned", "Completed"],
    datasets: [
      {
        data: [totalAssignedTickets, totalCompletedTickets],
        backgroundColor: [
          "#3B82F6", // bright blue
          "#F59E0B", // vivid amber
        ],
        hoverBackgroundColor: [
          "#2563EB", // darker blue
          "#B45309", // darker amber
        ],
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
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Assigned Tickets Card */}
            <div className="card bg-gradient-to-br from-blue-500 to-blue-700 shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 rounded-2xl border border-blue-300">
              <div className="card-body flex items-center gap-4">
                <div className="avatar">
                  <div className="w-16 h-16 rounded-full bg-base-300 flex justify-center items-center shadow-md">
                    <img src={bookIcon} alt="book-icon" />
                  </div>
                </div>
                <div>
                  <h2 className="card-title text-xl font-bold text-white">Assigned Tickets</h2>
                  <p className="text-lg text-white/90">{totalAssignedTickets}</p>
                </div>
              </div>
            </div>

            {/* Completed Tickets Card */}
            <div className="card bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 rounded-2xl border border-yellow-300">
              <div className="card-body flex items-center gap-4">
                <div className="avatar">
                  <div className="w-16 h-16 rounded-full bg-base-300 flex justify-center items-center shadow-md">
                    <img src={returnIcon} alt="return-icon" />
                  </div>
                </div>
                <div>
                  <h2 className="card-title text-xl font-bold text-white">Completed Tickets</h2>
                  <p className="text-lg text-white/90">{totalCompletedTickets}</p>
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
                <h2 className="card-title text-lg font-bold">Browse Tickets Inventory</h2>
              </div>
            </div>

            {/* Logo Card */}
            <div className="flex items-center justify-center p-4 bg-base-100 shadow-lg rounded-2xl border border-base-300">
              <img src={logo} alt="logo" className="w-auto max-h-28 object-contain" />
            </div>
          </div>

          {/* Quote Card */}
          <div className="card bg-base-100 shadow-xl p-6 rounded-2xl border border-base-300">
            <h4 className="text-lg font-semibold text-center text-gray-700">
              ✨🏙️ As the Rig Veda proclaims — “संगच्छध्वं संवदध्वं” — Let us walk together, speak
              together, and act with one mind. 💬🤝 Nagar Sathi is your companion in building a
              harmonious city. 🌸🌿
            </h4>
            <p className="text-sm text-gray-500 text-right mt-4">~ NagarSathi Team</p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex-[2] flex flex-col items-center gap-10 xl:gap-16">
          {/* Pie Chart Card */}
          <div className="card bg-base-100 shadow-2xl p-6 w-full max-w-[400px] rounded-2xl border border-base-300">
            <h3 className="text-2xl font-bold text-center mb-4">Ticket Status</h3>
            <Pie data={data} options={options} />
          </div>

          {/* Legend Card */}
          <div className="card bg-base-100 shadow-lg p-6 flex flex-col items-center gap-6 w-full max-w-[400px] rounded-2xl border border-base-300">
            <img src={logo} alt="logo" className="w-20 h-20" />
            <div className="divider"></div>
            <div className="flex flex-col gap-4 text-base-content">
              <p className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-blue-500"></span>
                Total Assigned Tickets
              </p>
              <p className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-yellow-400"></span>
                Total Completed Tickets
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default UserDashboard;
