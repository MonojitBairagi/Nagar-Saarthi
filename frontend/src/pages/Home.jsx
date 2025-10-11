import React, { useEffect, useRef, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import UserDashboard from "../components/UserDashboard";
import AdminDashboard from "../components/AdminDashboard";
import StaffDashboard from "../components/StaffDashboard";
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

  // Auto-close sidebar on mobile when clicking outside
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

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }

  return (
    <div className="relative flex min-h-screen bg-base-200 text-base-content transition-all duration-300">
      {/* Hamburger Button for mobile */}
      <button
        onClick={() => setIsSideBarOpen(!isSideBarOpen)}
        className="md:hidden z-20 absolute right-6 top-4 sm:top-6 flex justify-center items-center bg-primary text-primary-content rounded-md h-10 w-10 shadow-md hover:scale-105 transition-transform duration-200"
      >
        <GiHamburgerMenu className="text-2xl" />
      </button>

      {/* Sidebar */}
      <div ref={sidebarRef}>
        <Sidebar
          isSideBarOpen={isSideBarOpen}
          setIsSideBarOpen={setIsSideBarOpen}
          setSelectedComponent={setSelectedComponent}
        />
      </div>

      {/* Overlay for mobile */}
      {isSideBarOpen && (
        <div className="fixed inset-0 bg-base-300 bg-opacity-40 z-10 md:hidden backdrop-blur-sm"></div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-4 overflow-y-auto bg-base-100 text-base-content rounded-tl-2xl shadow-inner transition-all duration-300">
        {(() => {
          // Render component based on selectedComponent and user role
          switch (selectedComponent) {
            case "Dashboard":
              switch (user?.role) {
                case "User":
                  return <UserDashboard />;
                case "Admin":
                  return <AdminDashboard />;
                case "Staff":
                  return <StaffDashboard />;
              }
            case "Tickets":
              return <TicketManagement />;
            case "HeatMap":
              return <ComplaintHeatMap />;
            case "Analysis":
              return <MonthlyAnalysis />;
            case "Theme":
              return <ThemePage />;
            case "Catalog":
              return <Catalog />;
            case "Users":
              return user.role === "Admin" ? <Users /> : null;
            case "Staff":
              return user.role === "Admin" ? <Staff /> : null;
            case "My Assigned Tickets":
              return user.role === "Staff" ? <MyAssignedTickets /> : null;
            case "My Tickets":
              return user.role === "User" ? <MyTickets /> : null;
            default:
              // Default dashboard based on role
              switch (user?.role) {
                case "User":
                  return <UserDashboard />;
                case "Admin":
                  return <AdminDashboard />;
                case "Staff":
                  return <StaffDashboard />;
              }
          }
        })()}
      </main>
    </div>
  );
};

export default Home;
