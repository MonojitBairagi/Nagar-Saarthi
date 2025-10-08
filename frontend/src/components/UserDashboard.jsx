import React, { useState, useEffect } from "react";
import logo_with_title from "../assets/gm-with-title.png";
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
  const { settingPopup } = useSelector((state) => state.popup);
  const { userAssignedTickets = [] } = useSelector((state) => state.assign) || {};

  const [totalAssignedTickets, setTotalAssignedTickets] = useState(0);
  const [totalCompletedTickets, setTotalCompletedTickets] = useState(0);

  useEffect(() => {
    setTotalAssignedTickets(userAssignedTickets.filter((ticket) => ticket.completed === false).length);
    setTotalCompletedTickets(userAssignedTickets.filter((ticket) => ticket.completed === true).length);
  }, [userAssignedTickets]);

  const data = {
    labels: ["Assigned", "Completed"],
    datasets: [
      {
        data: [totalAssignedTickets, totalCompletedTickets],
        backgroundColor: ["#003366", "#001F3F"],
        hoverOffset: 4,
      },
    ],
  };

  return (
    <>
      <main className="relative flex-1 p-6 pt-28 bg-base-200 min-h-screen">
        <Header />

        <div className="flex flex-col xl:flex-row gap-8">
          {/* LEFT SECTION */}
          <div className="flex-[4] flex flex-col gap-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Assigned Tickets Card */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded bg-gray-200 flex justify-center items-center">
                      <img src={bookIcon} alt="book-icon" />
                    </div>
                  </div>
                  <h2 className="card-title">Your Assigned Tickets</h2>
                  <p className="text-gray-500">{totalAssignedTickets}</p>
                </div>
              </div>

              {/* Completed Tickets Card */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded bg-gray-200 flex justify-center items-center">
                      <img src={returnIcon} alt="return-icon" />
                    </div>
                  </div>
                  <h2 className="card-title">Your Completed Tickets</h2>
                  <p className="text-gray-500">{totalCompletedTickets}</p>
                </div>
              </div>

              {/* Browse Tickets Card */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded bg-gray-200 flex justify-center items-center">
                      <img src={browseIcon} alt="browse-icon" />
                    </div>
                  </div>
                  <h2 className="card-title">Browse Tickets Inventory</h2>
                </div>
              </div>

              {/* Logo */}
              <div className="flex items-center justify-center">
                <img src={logo} alt="logo" className="w-auto max-h-28 object-contain" />
              </div>
            </div>

            {/* Quote Card */}
            <div className="card bg-base-100 shadow-xl p-6">
              <h4 className="text-lg font-semibold">
                ✨🏙️ As the Rig Veda proclaims — “संगच्छध्वं संवदध्वं” — Let us walk together, speak
                together, and act with one mind. 💬🤝 Nagar Sathi is your companion in building a
                harmonious city. 🌸🌿
              </h4>
              <p className="text-sm text-right text-gray-500 mt-4">~ NagarSathi Team</p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex-[2] flex flex-col items-center gap-10 xl:gap-16">
            {/* Pie Chart */}
            <div className="card bg-base-100 shadow-xl p-6 w-full max-w-[350px]">
              <Pie data={data} options={{ cutout: "30%" }} />
            </div>

            {/* Legend Card */}
            <div className="card bg-base-100 shadow-xl p-6 flex items-center gap-6 w-full max-w-[400px]">
              <img src={logo} alt="logo" className="w-20 h-20" />
              <span className="divider divider-horizontal"></span>
              <div className="flex flex-col gap-4 text-[#003366]">
                <p className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#003366]"></span>
                  Total assigned Tickets
                </p>
                <p className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#001F3F]"></span>
                  Total completed Tickets
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default UserDashboard;
