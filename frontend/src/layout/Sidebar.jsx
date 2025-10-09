import React, { useEffect } from "react";
import logo from "../assets/logo.png";
import logoutIcon from "../assets/logout.png";
import dashboardIcon from "../assets/element.png";
import bookIcon from "../assets/book.png";
import catalogIcon from "../assets/catalog.png";
import closeIcon from "../assets/close-square.png";
import settingIcon from "../assets/setting-white.png";
import usersIcon from "../assets/people.png";
import { RiAdminFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser, resetAuthSlice } from "../store/slices/authSlice.js";
import { toast } from "react-toastify";
import { toggleAddNewAdminPopup, toggleSettingPopup } from "../store/slices/popupSlice.js";
import AddNewAdmin from "../popups/AddNewAdmin";
import SettingPopup from "../popups/SettingPopup";
import { useNavigate } from "react-router-dom";

const SideBar = ({ isSideBarOpen, setIsSideBarOpen, setSelectedComponent }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { addNewAdminPopup, settingPopup } = useSelector(state => state.popup);
  const { loading, error, message, user, isAuthenticated } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
    if (message) {
      toast.success(message);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, isAuthenticated, error, loading, message]);

  return (
    <>
      <aside
        className={`${
          isSideBarOpen ? "left-0" : "-left-full"
        } z-10 transition-all duration-700 md:relative md:left-0 flex w-64 bg-base-200 text-base-content flex-col h-full shadow-lg`}
        style={{ position: "fixed" }}
      >
        {/* Logo */}
        <div className="px-6 py-6 border-b border-base-300 flex justify-center">
          <img src={logo} alt="logo" className="w-32 h-auto" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-6 space-y-3 mt-4 overflow-y-auto scrollbar-thin scrollbar-thumb-primary scrollbar-track-base-200">
          <button
            onClick={() => setSelectedComponent("Dashboard")}
            className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
          >
            <img src={dashboardIcon} alt="icon" className="w-5 h-5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setSelectedComponent("Tickets")}
            className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
          >
            <img src={bookIcon} alt="icon" className="w-5 h-5" />
            <span>Tickets</span>
          </button>

          <button
            onClick={() => setSelectedComponent("HeatMap")}
            className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
          >
            <img src={bookIcon} alt="icon" className="w-5 h-5" />
            <span>HeatMap</span>
          </button>

          <button
            onClick={() => setSelectedComponent("Analysis")}
            className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
          >
            <img src={bookIcon} alt="icon" className="w-5 h-5" />
            <span>Monthly Analysis</span>
          </button>

          <button
            onClick={() => setSelectedComponent("Theme")}
            className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
          >
            <img src={bookIcon} alt="icon" className="w-5 h-5" />
            <span>Theme</span>
          </button>

          {isAuthenticated && user?.role === "Admin" && (
            <>
              <button
                onClick={() => setSelectedComponent("Catalog")}
                className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
              >
                <img src={catalogIcon} alt="icon" className="w-5 h-5" />
                <span>Catalog</span>
              </button>

              <button
                onClick={() => setSelectedComponent("Users")}
                className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
              >
                <img src={usersIcon} alt="icon" className="w-5 h-5" />
                <span>Users</span>
              </button>

              <button
                onClick={() => setSelectedComponent("Staff")}
                className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
              >
                <img src={usersIcon} alt="icon" className="w-5 h-5" />
                <span>Staff</span>
              </button>

              <button
                onClick={() => dispatch(toggleAddNewAdminPopup())}
                className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
              >
                <RiAdminFill className="w-5 h-5" />
                <span>Add New Admin</span>
              </button>
            </>
          )}

          {isAuthenticated && user?.role === "User" && (
            <button
              onClick={() => setSelectedComponent("My Tickets")}
              className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
            >
              <img src={catalogIcon} alt="icon" className="w-5 h-5" />
              <span>My Tickets</span>
            </button>
          )}

          {isAuthenticated && user?.role === "Staff" && (
            <button
              onClick={() => setSelectedComponent("My Assigned Tickets")}
              className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
            >
              <img src={catalogIcon} alt="icon" className="w-5 h-5" />
              <span>My Assigned Tickets</span>
            </button>
          )}

          <button
            onClick={() => dispatch(toggleSettingPopup())}
            className="w-full py-2 font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center space-x-3"
          >
            <img src={settingIcon} alt="icon" className="w-5 h-5" />
            <span>Update Credentials</span>
          </button>
        </nav>

        {/* Logout */}
        <div className="px-6 py-4 border-t border-base-300">
          <button
            className="w-full py-2 font-semibold rounded-lg bg-error hover:bg-error-focus text-white flex items-center space-x-3 transition-colors"
            onClick={handleLogout}
          >
            <img src={logoutIcon} alt="icon" className="w-5 h-5" />
            <span>Log Out</span>
          </button>
        </div>

        {/* Close Sidebar Button */}
        <img
          src={closeIcon}
          alt="close"
          onClick={() => setIsSideBarOpen(!isSideBarOpen)}
          className="absolute top-4 right-4 block md:hidden cursor-pointer w-6 h-6"
        />
      </aside>

      {addNewAdminPopup && <AddNewAdmin />}
      {settingPopup && <SettingPopup />}
    </>
  );
};

export default SideBar;
