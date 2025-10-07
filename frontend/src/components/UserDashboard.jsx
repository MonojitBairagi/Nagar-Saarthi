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
  const { userAssignedTickets } = useSelector((state) => state.assign) || {
    userAssignedTickets: [],
  };


  const [totalAssignedTickets, setTotalAssignedTickets] = useState(0);
  const [totalCompletedTickets, setTotalCompletedTickets] = useState(0);

  useEffect(() => {
    const assigned = Array.isArray(userAssignedTickets) ? userAssignedTickets : [];
    const assignedTickets = assigned.filter((ticket) => ticket.completed === false);
    const completedTickets = assigned.filter((ticket) => ticket.completed === true);
    setTotalAssignedTickets(assignedTickets.length);
    setTotalCompletedTickets(completedTickets.length);
  }, [userAssignedTickets]);

  const data = {
    labels: ["assigned", "completed"],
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
      <main className="relative flex-1 p-6 pt-28 bg-[#f5f7fa] min-h-screen">
        <Header />
        <div className="flex flex-col-reverse xl:flex-row gap-8">
          {/* LEFT SECTION */}
          <div className="flex-[4] flex flex-col gap-7 text-[#003366]">
            <div className="flex flex-col gap-7">
              <div className="flex flex-col lg:flex-row gap-7">
                <div className="flex items-center gap-3 bg-white p-5 min-h-[120px] rounded-xl shadow hover:shadow-lg transition">
                  <span className="w-[2px] bg-[#003366] h-20 lg:h-full"></span>
                  <span className="bg-gray-300 h-20 lg:h-full min-w-20 flex justify-center items-center">
                    <img src={bookIcon} alt="book-icon" className="w-8 h-8" />
                  </span>
                  <p className="text-lg xl:text-xl font-semibold">
                    Your assigned Ticket List
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-white p-5 min-h-[120px] rounded-xl shadow hover:shadow-lg transition">
                  <span className="w-[2px] bg-[#001F3F] h-20 lg:h-full"></span>
                  <span className="bg-gray-300 h-20 lg:h-full min-w-20 flex justify-center items-center">
                    <img src={returnIcon} alt="return-icon" className="w-8 h-8" />
                  </span>
                  <p className="text-lg xl:text-xl font-semibold">
                    Your completed Ticket List
                  </p>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-7">
                <div className="flex items-center gap-3 bg-white p-5 max-h-[120px] rounded-xl shadow hover:shadow-lg transition">
                  <span className="w-[2px] bg-[#2D3748] h-20 lg:h-full"></span>
                  <span className="bg-gray-200 h-20 lg:h-full min-w-20 flex justify-center items-center">
                    <img src={browseIcon} alt="browse-icon" className="w-8 h-8" />
                  </span>
                  <p className="text-lg xl:text-xl font-semibold">
                    Let's Browse Tickets Inventory
                  </p>
                </div>

                <img src={logo_with_title} alt="logo" className="hidden lg:block w-auto max-h-28 object-contain" />
              </div>
            </div>

            <div className="bg-white p-7 text-lg sm:text-xl xl:text-2xl font-semibold relative rounded-2xl shadow">
              <h4>
                ✨🏙️ As the Rig Veda proclaims — “संगच्छध्वं संवदध्वं” — Let us walk together, speak together, and act with one mind. 💬🤝 Nagar Sathi is your companion in building a harmonious city. 🌸🌿


              </h4>
              <p className="text-gray-600 text-sm sm:text-base absolute right-6 bottom-4">
                ~ NagarSathi Team
              </p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex-[2] flex flex-col items-center gap-10 xl:gap-16">
            <div className="w-full max-w-[350px]">
              <Pie data={data} options={{ cutout: "30%" }} />
            </div>

            <div className="bg-white flex items-center p-6 gap-6 shadow rounded-xl w-full max-w-[400px]">
              <img src={logo} alt="logo" className="w-20 h-20" />
              <span className="w-[2px] bg-[#001F3F] h-full"></span>
              <div className="flex flex-col gap-4 text-[#003366]">
                <p className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#003366]"></span>
                  <span>Total assigned Tickets</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#001F3F]"></span>
                  <span>Total completed Tickets</span>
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
