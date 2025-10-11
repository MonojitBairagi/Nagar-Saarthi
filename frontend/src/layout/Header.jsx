import React, { useEffect, useState } from "react";
import settingIcon from "../assets/setting.png";
import userIcon from "../assets/user.png";
import { useDispatch, useSelector } from "react-redux";
import { toggleSettingPopup } from "../store/slices/popupSlice.js";

const Header = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  // State for live clock and date
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    // Update time and date every second
    const updateDateTime = () => {
      const now = new Date();

      const hours = now.getHours() % 12 || 12;
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = now.getHours() >= 12 ? "PM" : "AM";
      setCurrentTime(`${hours}:${minutes} ${ampm}`);

      const options = { month: "short", day: "numeric", year: "numeric" };
      setCurrentDate(now.toLocaleDateString("en-US", options));
    };

    updateDateTime();
    const intervalId = setInterval(updateDateTime, 1000);

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, []);

  return (
    <header className="absolute top-0 bg-base-100 w-full py-4 px-6 left-0 shadow-md flex justify-between items-center z-50">
      {/* LEFT SIDE: User Info */}
      <div className="flex items-center gap-2">
        <img src={userIcon} alt="userIcon" className="w-6 h-6" />
        <div className="flex flex-col text-base-content">
          <span className="text-sm sm:text-lg lg:text-xl font-semibold">
            {user?.name || "Guest"}
          </span>
          <span className="text-xs sm:text-sm font-medium">
            {user?.role || "User"}
          </span>
        </div>
      </div>

      {/* RIGHT SIDE: Time, Date & Settings */}
      <div className="flex items-center gap-4">
        {/* Date & Time Display */}
        <div className="flex flex-col text-right text-sm md:text-base font-medium text-primary">
          <span className="font-bold">{currentTime}</span>
          <span className="text-base-content/80">{currentDate}</span>
        </div>

        {/* Divider */}
        <div className="divider divider-horizontal h-6"></div>

        {/* Settings Button */}
        <button
          className="btn btn-ghost btn-circle"
          onClick={() => dispatch(toggleSettingPopup())}
          title="Settings"
        >
          <img src={settingIcon} alt="settings" className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;
