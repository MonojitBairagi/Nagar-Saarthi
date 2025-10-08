import React, { useEffect, useRef, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import UserDashboard from "../components/UserDashboard";
import AdminDashboard from "../components/AdminDashboard";
import TicketManagement from "../components/TicketManagement";
import Catalog from "../components/Catalog";
import MyAssignedTickets from "../components/MyAssignedTickets";
import MyTickets from "../components/MyTickets";
import Users from "../components/Users";
import Staff from "../components/Staff";
import ComplaintHeatMap from "../components/ComplaintHeatMap";
import MonthlyAnalysis from "../components/MonthlyAnalysis";

import ThemePage from "../components/ThemePage";
const Home = () => {
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState("");
  const sidebarRef = useRef();

  const { user, isAuthenticated } = useSelector((state) => state.auth);

  // Auto-close sidebar on mobile when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        window.innerWidth < 768
      ) {
        setIsSideBarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }

  return (
    <>
      <div className="relative flex min-h-screen bg-gray-100">
        {/* Hamburger Button */}
        <div className="md:hidden z-20 absolute right-6 top-4 sm:top-6 flex justify-center items-center bg-black rounded-md h-9 w-9 text-white">
          <GiHamburgerMenu
            className="text-2xl"
            onClick={() => setIsSideBarOpen(!isSideBarOpen)}
          />
        </div>

        {/* Sidebar with ref */}
        <div ref={sidebarRef}>
          <Sidebar
            isSideBarOpen={isSideBarOpen}
            setIsSideBarOpen={setIsSideBarOpen}
            setSelectedComponent={setSelectedComponent}
          />
        </div>

        {/* Optional Overlay on Mobile */}
        {isSideBarOpen && (
          <div className="fixed inset-0 bg-black opacity-30 z-10 md:hidden"></div>
        )}

        {/* Main Content */}
        <div className="flex-1 md:ml-64 p-4 overflow-y-auto z-0">
          {
            (() => {
              switch (selectedComponent) {
                case "Dashboard":
                  return user?.role === "Admin" ? (
                    <AdminDashboard />
                  ) : (
                    <UserDashboard />
                  );
                case "Tickets":
                  return <TicketManagement />;
                case "HeatMap":
                  return <ComplaintHeatMap/>;
                case "Analysis":
                  return <MonthlyAnalysis/>;
                case "Theme":
                  return <ThemePage/>;
                case "Catalog":
                  return user.role === "Admin" ? <Catalog /> : <Catalog />;
                case "Users":
                  return user.role === "Admin" ? <Users /> : null;
                case "Staff":
                  return user.role === "Admin" ? <Staff /> : null;
                case "My Assigned Tickets":
                  return user.role === "Staff" ? <MyAssignedTickets /> : null;
                case "My Tickets":
                  return user.role === "User" ? <MyTickets /> : null; 
                default:
                  return user?.role === "User" ? (
                    <UserDashboard />
                  ) : (
                    <AdminDashboard />
                  );
              }
            })()
          }
        </div>
      </div>
    </>
  );
};

export default Home;

