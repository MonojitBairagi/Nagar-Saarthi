import React, { useEffect, useState } from "react";
import adminIcon from "../assets/pointing.png";
import usersIcon from "../assets/people-black.png";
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

// Register chart.js components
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

const AdminDashboard = () => {
  // Get authenticated user and all relevant data from Redux store
  const { user } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.user);
  const { tickets } = useSelector((state) => state.ticket);
  const { allAssignedTickets } = useSelector((state) => state.assign);

  // State to hold aggregated statistics
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalAdmins, setTotalAdmins] = useState(0);
  const [totalTickets, setTotalTickets] = useState(
    (tickets && tickets.length) || 0
  );
  const [totalAssignedTickets, setTotalAssignedTickets] = useState(0);
  const [totalCompletedTickets, setTotalCompletedTickets] = useState(0);

  // Calculate stats whenever users or assigned tickets update
  useEffect(() => {
    setTotalUsers(users.filter((u) => u.role === "User").length);
    setTotalAdmins(users.filter((u) => u.role === "Admin").length);
    setTotalAssignedTickets(
      allAssignedTickets.filter((t) => t.completeDate === null).length
    );
    setTotalCompletedTickets(
      allAssignedTickets.filter((t) => t.completeDate !== null).length
    );
  }, [users, allAssignedTickets]);

  // Pie chart data
  const data = {
    labels: ["Assigned Tickets", "Completed Tickets"],
    datasets: [
      {
        data: [totalAssignedTickets, totalCompletedTickets],
        backgroundColor: [
          "rgba(59, 130, 246, 0.8)", // Assigned tickets
          "rgba(16, 185, 129, 0.8)", // Completed tickets
        ],
        borderColor: [
          "rgba(59, 130, 246, 1)",
          "rgba(16, 185, 129, 1)",
        ],
        borderWidth: 2,
        hoverOffset: 10,
      },
    ],
  };

  // Pie chart options
  const options = {
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: {
          padding: 20,
          color: "#4B5563",
          font: { size: 14, weight: "bold" },
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.label}: ${context.parsed}`,
        },
      },
    },
    cutout: "40%",
  };

  return (
    <main className="relative flex-1 p-6 pt-28 bg-base-200 min-h-screen">
      <Header />

      <div className="flex flex-col-reverse xl:flex-row gap-10">
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-8 lg:flex-row xl:flex-col flex-[2]">
          {/* Pie Chart Card */}
          <div className="card card-compact bg-base-100 shadow-2xl flex-1 border border-base-300 rounded-2xl hover:shadow-4xl transition-shadow duration-300 glass">
            <div className="card-body">
              <h2 className="card-title text-2xl font-bold text-primary">
                Ticket Distribution
              </h2>
              <div className="flex justify-center items-center">
                <Pie data={data} options={options} />
              </div>
              <div className="flex gap-6 mt-6 justify-center">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"></span>
                  Assigned Tickets
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-gradient-to-r from-green-400 to-green-600"></span>
                  Completed Tickets
                </div>
              </div>
            </div>
          </div>

          {/* Logo Card */}
          <div className="card bg-base-100 shadow-lg p-6 flex flex-col items-center border border-base-300 rounded-2xl hover:shadow-2xl transition-shadow duration-300 glass">
            <img
              src={logo}
              alt="logo"
              className="w-40 h-40 rounded-lg shadow-lg animate-pulse"
            />
            <p className="text-center font-bold text-primary text-lg mt-4">
              Nagar Saarthi Admin Dashboard
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-8 flex-[4]">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="stats shadow-lg bg-base-100 border border-base-300 rounded-2xl glass">
              {/* Total Users */}
              <div className="stat">
                <div className="stat-figure text-primary">
                  <img src={usersIcon} alt="users" className="w-10 h-10" />
                </div>
                <div className="stat-title text-lg font-semibold">
                  Total Users
                </div>
                <div className="stat-value text-3xl text-primary font-bold">
                  {totalUsers}
                </div>
                <div className="stat-desc">User Base</div>
              </div>

              {/* Total Tickets */}
              <div className="stat">
                <div className="stat-figure text-secondary">
                  <img src={bookIcon} alt="tickets" className="w-10 h-10" />
                </div>
                <div className="stat-title text-lg font-semibold">
                  Tickets
                </div>
                <div className="stat-value text-3xl text-secondary font-bold">
                  {totalTickets}
                </div>
                <div className="stat-desc">Total Ticket Count</div>
              </div>

              {/* Total Admins */}
              <div className="stat">
                <div className="stat-figure text-accent">
                  <img src={adminIcon} alt="admins" className="w-10 h-10" />
                </div>
                <div className="stat-title text-lg font-semibold">Admins</div>
                <div className="stat-value text-3xl text-accent font-bold">
                  {totalAdmins}
                </div>
                <div className="stat-desc">Total Admin Count</div>
              </div>
            </div>
          </div>

          {/* Profile Card */}
          <div className="card w-full bg-base-100 shadow-2xl p-6 flex flex-col items-center border border-base-300 rounded-2xl hover:shadow-3xl transition-shadow duration-300 glass">
            <div className="avatar">
              <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img src={user?.avatar?.url} alt="avatar" />
              </div>
            </div>
            <h2 className="text-2xl font-bold mt-4">{user?.name}</h2>
            <p className="text-sm text-center text-base-content mt-2">
              🙏 Namaste Admin! Manage the forum efficiently and oversee all
              operations and insights with ease.
            </p>
          </div>

          {/* Quote Card */}
          <div className="card bg-base-100 shadow-lg p-6 text-lg font-semibold border border-base-300 rounded-2xl hover:shadow-xl transition-shadow duration-300 glass">
            <h2 className="text-center text-primary text-2xl">
              ✨🏙️ As the Rig Veda proclaims — “संगच्छध्वं संवदध्वं” —
              Let us walk together, speak together, and act with one mind.
              💬🤝 Nagar Saarthi is your companion in building a harmonious city.
              🌸🌿
            </h2>
            <p className="text-right text-sm mt-4">~ NagarSaarthi Team</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AdminDashboard;
