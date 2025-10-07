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
  const { user } = useSelector(state => state.auth);
  const { users } = useSelector(state => state.user);
  const { tickets } = useSelector(state => state.ticket);
  const { allAssignedTickets } = useSelector(state => state.assign);

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalAdmins, setTotalAdmins] = useState(0);
  const [totalTickets, setTotalTickets] = useState((tickets && tickets.length) || 0);
  const [totalAssignedTickets, setTotalAssignedTickets] = useState(0);
  const [totalCompletedTickets, setTotalCompletedTickets] = useState(0);

  useEffect(() => {
    const numberOfUsers = users.filter(user => user.role === "User");
    const numberOfAdmins = users.filter(user => user.role === "Admin");
    setTotalUsers(numberOfUsers.length);
    setTotalAdmins(numberOfAdmins.length);

    const numberOfTotalAssignedTickets = allAssignedTickets.filter(
      ticket => ticket.completeDate === null
    );
    const numberOfTotalCompletedTickets = allAssignedTickets.filter(
      ticket => ticket.completeDate !== null
    );
    setTotalAssignedTickets(numberOfTotalAssignedTickets.length);
    setTotalCompletedTickets(numberOfTotalCompletedTickets.length);
  }, [users, allAssignedTickets]);

  const data = {
    labels: ["Total Assigned Tickets", "Total Completed Tickets"],
    datasets: [
      {
        data: [totalAssignedTickets, totalCompletedTickets],
        backgroundColor: ["#003366", "#001F3F"], // ✅ Pie colors updated
        hoverOffset: 4,
      },
    ],
  };

  return (
    <>
      <main className="relative flex-1 p-6 pt-28">
        <Header />
        <div className="flex flex-col-reverse xl:flex-row">
          {/* LEFT SIDE */}
          <div className="flex-[2] flex-col gap-7 lg:flex-row flex lg:items-center xl:flex-col justify-between xl:gap-20 py-5">
            <div className="xl:flex-[4] flex items-end w-full content-center">
              <Pie data={data} options={{ cutout: "30%" }} className="mx-auto lg:mx-0 w-full h-auto" />
            </div>
            <div className="flex items-center p-8 w-full sm:w-[400px] xl:w-fit mr-5 xl:p-3 2xl:p-6 gap-5 h-fit xl:min-h-[150px] bg-white xl:flex-1 rounded-lg">
              <img src={logo} alt="logo" className="h-[200px] w-[200px] xl:flex-1 rounded-lg" />
              <span className="w-[2px] bg-[#001F3F] h-full"></span>
              <div className="flex flex-col gap-3 text-[#003366]"> {/* ✅ Text color updated */}
                <p className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#003366]"></span> {/* ✅ Legend color */}
                  <span>Total Assigned Tickets</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#001F3F]"></span> {/* ✅ Legend color */}
                  <span>Total Completed Tickets</span>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-[4] flex-col gap-7 lg:gap-16 lg:px-7 lg:py-5 justify-between xl:min-h-[85.5vh] text-[#003366]"> {/* ✅ Global text color */}
            <div className="flex flex-col-reverse lg:flex-row gap-7 flex-[4]">
              <div className="flex flex-col gap-7 flex-1">
                {/* Total Users Card */}
                <div className="flex items-center gap-3 bg-white p-5 max-h-[120px] overflow-y-hidden rounded-lg transition hover:shadow-inner duration-300 w-full lg:max-w-[360px]">
                  <span className="bg-gray-300 h-20 min-w-20 flex justify-center items-center rounded-lg">
                    <img src={usersIcon} alt="users-icon" className="w-8 h-8" />
                  </span>
                  <span className="w-[2px] bg-[#001F3F] h-20 lg:h-full"></span>
                  <div className="flex flex-col items-center gap-2">
                    <h4 className="font-black text-3xl">{totalUsers}</h4>
                    <p className="font-light text-sm">Total User Base</p>
                  </div>
                </div>

                {/* Total Books Card */}
                <div className="flex items-center gap-3 bg-white p-5 max-h-[120px] overflow-y-hidden rounded-lg transition hover:shadow-inner duration-300 w-full lg:max-w-[360px]">
                  <span className="bg-gray-300 h-20 min-w-20 flex justify-center items-center rounded-lg">
                    <img src={bookIcon} alt="book-icon" className="w-8 h-8" />
                  </span>
                  <span className="w-[2px] bg-[#001F3F] h-20 lg:h-full"></span>
                  <div className="flex flex-col items-center gap-2">
                    <h4 className="font-black text-3xl">{totalTickets}</h4>
                    <p className="font-light text-sm">Total Ticket Count</p>
                  </div>
                </div>

                {/* Total Admins Card */}
                <div className="flex items-center gap-3 bg-white p-5 max-h-[120px] overflow-y-hidden rounded-lg transition hover:shadow-inner duration-300 w-full lg:max-w-[360px]">
                  <span className="bg-gray-300 h-20 min-w-20 flex justify-center items-center rounded-lg">
                    <img src={adminIcon} alt="users-icon" className="w-8 h-8" />
                  </span>
                  <span className="w-[2px] bg-[#001F3F] h-20 lg:h-full"></span>
                  <div className="flex flex-col items-center gap-2">
                    <h4 className="font-black text-3xl">{totalAdmins}</h4>
                    <p className="font-light text-sm">Total Admin Count</p>
                  </div>
                </div>
              </div>

              {/* User Profile Section */}
              <div className="flex flex-col lg:flex-row flex-1 items-center justify-center">
                <div className="bg-white p-5 rounded-lg h-full flex flex-col justify-center items-center gap-4">
                  <img src={user?.avatar?.url} alt="avatar" className="rounded-full w-32 h-32 object-cover" />
                  <h2 className="text-xl 2xl:text-2xl font-semibold text-center">{user?.name}</h2>
                  <p className="text-gray-600 text-sm 2xl:text-base text-center">
                    🙏 Namaste Admin! Manage the forum efficiently and oversee all operations and insights with ease.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote Section */}
            <div className="hidden xl:flex bg-white p-7 text-lg sm:text-xl xl:text-3xl 2xl:text-4xl min-h-52 font-semibold relative flex-[3] justify-center items-center rounded-2xl text-[#003366]"> {/* ✅ Text updated */}
              <h2 className="overflow-y-hidden">
                ✨🏙️ As the Rig Veda proclaims — “संगच्छध्वं संवदध्वं” — Let us walk together, speak together, and act with one mind. 💬🤝 Nagar Sathi is your companion in building a harmonious city. 🌸🌿


              </h2>
              <p className="text-sm sm:text-lg absolute right-[35px] sm:right-[78px] bottom-[10px]">~NagarSathi Team</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AdminDashboard;

