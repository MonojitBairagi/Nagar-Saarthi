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
  const { user } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.user);
  const { tickets } = useSelector((state) => state.ticket);
  const { allAssignedTickets } = useSelector((state) => state.assign);

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalAdmins, setTotalAdmins] = useState(0);
  const [totalTickets, setTotalTickets] = useState((tickets && tickets.length) || 0);
  const [totalAssignedTickets, setTotalAssignedTickets] = useState(0);
  const [totalCompletedTickets, setTotalCompletedTickets] = useState(0);

  useEffect(() => {
    setTotalUsers(users.filter((u) => u.role === "User").length);
    setTotalAdmins(users.filter((u) => u.role === "Admin").length);
    setTotalAssignedTickets(allAssignedTickets.filter((t) => t.completeDate === null).length);
    setTotalCompletedTickets(allAssignedTickets.filter((t) => t.completeDate !== null).length);
  }, [users, allAssignedTickets]);

  const data = {
    labels: ["Assigned Tickets", "Completed Tickets"],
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
      <main className="relative flex-1 p-6 pt-28">
        <Header />

        <div className="flex flex-col-reverse xl:flex-row gap-6">
          {/* LEFT SIDE */}
          <div className="flex flex-col gap-7 lg:flex-row xl:flex-col flex-[2]">
            <div className="card card-compact bg-base-100 shadow-xl flex-1">
              <div className="card-body">
                <Pie data={data} options={{ cutout: "30%" }} />
                <div className="flex gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#003366]"></span>
                    Assigned Tickets
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#001F3F]"></span>
                    Completed Tickets
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg p-6 flex flex-col items-center gap-4">
              <img src={logo} alt="logo" className="w-40 h-40 rounded-lg" />
              <p className="text-center font-semibold text-primary">
                Nagar Sathi Admin Dashboard
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-7 flex-[4]">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="stats shadow bg-base-100">
                <div className="stat">
                  <div className="stat-figure">
                    <img src={usersIcon} alt="users" className="w-10 h-10" />
                  </div>
                  <div className="stat-title">Total Users</div>
                  <div className="stat-value">{totalUsers}</div>
                  <div className="stat-desc">User Base</div>
                </div>

                <div className="stat">
                  <div className="stat-figure">
                    <img src={bookIcon} alt="tickets" className="w-10 h-10" />
                  </div>
                  <div className="stat-title">Tickets</div>
                  <div className="stat-value">{totalTickets}</div>
                  <div className="stat-desc">Total Ticket Count</div>
                </div>

                <div className="stat">
                  <div className="stat-figure">
                    <img src={adminIcon} alt="admins" className="w-10 h-10" />
                  </div>
                  <div className="stat-title">Admins</div>
                  <div className="stat-value">{totalAdmins}</div>
                  <div className="stat-desc">Total Admin Count</div>
                </div>
              </div>
            </div>

            {/* Profile Card */}
            <div className="card w-full bg-base-100 shadow-xl p-6 flex flex-col items-center">
              <div className="avatar">
                <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img src={user?.avatar?.url} alt="avatar" />
                </div>
              </div>
              <h2 className="text-xl font-semibold">{user?.name}</h2>
              <p className="text-sm text-center text-gray-500">
                🙏 Namaste Admin! Manage the forum efficiently and oversee all operations and insights with ease.
              </p>
            </div>

            {/* Quote Section */}
            <div className="card bg-base-100 shadow-lg p-6 text-lg font-semibold">
              <h2 className="text-center text-primary text-2xl">
                ✨🏙️ As the Rig Veda proclaims — “संगच्छध्वं संवदध्वं” — Let us walk together, speak together, and act with one mind. 💬🤝 Nagar Sathi is your companion in building a harmonious city. 🌸🌿
              </h2>
              <p className="text-right text-sm mt-4">~NagarSathi Team</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AdminDashboard;
