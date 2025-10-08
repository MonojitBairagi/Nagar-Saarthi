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
import { logoutUser, resetAuthSlice } from "../store/slices/authSlice";
import { toast } from "react-toastify";
import { toggleAddNewAdminPopup, toggleSettingPopup } from "../store/slices/popUpSlice";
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
        className={`${isSideBarOpen ? "left-0" : "-left-full"} z-10 transition-all duration-700 md:relative md:left-0 flex w-64 bg-[#001F3F] text-white flex-col h-full shadow-lg`} // [style-modified: navy background and white text]
        style={{ position: "fixed" }}
      >
        <div className="px-6 py-6 border-b border-white/20"> {/* [style-modified: lighter border] */}
          <img src={logo} alt="logo" />
        </div>

        <nav className="flex-1 px-6 space-y-3 mt-4">
          <button onClick={() => setSelectedComponent("Dashboard")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
            <img src={dashboardIcon} alt="icon" className="w-5 h-5" />
            <span>Dashboard</span>
          </button>

          <button onClick={() => setSelectedComponent("Tickets")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
            <img src={bookIcon} alt="icon" className="w-5 h-5" />
            <span>Tickets</span>
          </button>
          
          <button onClick={() => setSelectedComponent("HeatMap")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
            <img src={bookIcon} alt="icon" className="w-5 h-5" />
            <span>HeatMap</span>
          </button>
          <button onClick={() => setSelectedComponent("Analysis")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
            <img src={bookIcon} alt="icon" className="w-5 h-5" />
            <span>Monthly Analysis</span>
          </button>
          <button onClick={() => setSelectedComponent("Theme")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
            <img src={bookIcon} alt="icon" className="w-5 h-5" />
            <span>Theme</span>
          </button>

          

          {isAuthenticated && user?.role === "Admin" && (
            <>
              <button onClick={() => setSelectedComponent("Catalog")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
                <img src={catalogIcon} alt="icon" className="w-5 h-5" />
                <span>Catalog</span>
              </button>

              <button onClick={() => setSelectedComponent("Users")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
                <img src={usersIcon} alt="icon" className="w-5 h-5" />
                <span>Users</span>
              </button>

              <button onClick={() => setSelectedComponent("Staff")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
                <img src={usersIcon} alt="icon" className="w-5 h-5" />
                <span>Staff</span>
              </button>

              <button onClick={() => dispatch(toggleAddNewAdminPopup())} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
                <RiAdminFill className="w-5 h-5" />
                <span>Add New Admin</span>
              </button>
            </>
          )}

          {isAuthenticated && user?.role === "User" && (
            <button onClick={() => setSelectedComponent("My Tickets")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
              <img src={catalogIcon} alt="icon" className="w-5 h-5" />
              <span>My Tickets</span>
            </button>
          )}

          {isAuthenticated && user?.role === "Staff" && (
            <button onClick={() => setSelectedComponent("My Assigned Tickets")} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
              <img src={catalogIcon} alt="icon" className="w-5 h-5" />
              <span>My Assigned Tickets</span>
            </button>
          )}

          <button onClick={() => dispatch(toggleSettingPopup())} className="w-full py-2 font-semibold rounded-lg hover:bg-[#003366] flex items-center space-x-3 transition text-white"> {/* [style-modified] */}
            <img src={settingIcon} alt="icon" className="w-5 h-5" />
            <span>Update Credentials</span>
          </button>

        </nav> 

        <div className="px-6 py-4 border-t border-white/20"> {/* [style-modified] */}
          <button className="mt-4 w-full py-2 font-semibold rounded-lg hover:bg-red-600 bg-red-500 text-white flex items-center space-x-3 transition" onClick={handleLogout}> {/* [style-modified] */}
            <img src={logoutIcon} alt="icon" className="w-5 h-5" />
            <span>Log Out</span>
          </button>
        </div>

        <img src={closeIcon} alt="icon" onClick={() => setIsSideBarOpen(!isSideBarOpen)} className="absolute top-0 right-4 mt-4 block md:hidden cursor-pointer w-6 h-6" />
      </aside>

      {addNewAdminPopup && <AddNewAdmin />}
      {settingPopup && <SettingPopup />}
    </>
  );
};

export default SideBar;




