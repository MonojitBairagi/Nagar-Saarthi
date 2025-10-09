import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updatePassword } from "../store/slices/authSlice.js";
import { toggleSettingPopup } from "../store/slices/popupSlice.js";

const SettingPopup = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    const data = { currentPassword, newPassword, confirmNewPassword };
    dispatch(updatePassword(data));
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-lg relative">
        {/* Close Button */}
        <button
          className="btn btn-sm btn-circle absolute right-4 top-4"
          onClick={() => dispatch(toggleSettingPopup())}
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="avatar">
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
              ⚙️
            </div>
          </div>
          <h3 className="text-2xl font-bold text-primary">Change Credentials</h3>
        </div>

        {/* Form */}
        <form onSubmit={handleUpdatePassword} className="space-y-4">
          <div className="form-control">
            <label className="label font-semibold">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div className="form-control">
            <label className="label font-semibold">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div className="form-control">
            <label className="label font-semibold">Confirm New Password</label>
            <input
              type="password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              placeholder="Confirm new password"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Buttons */}
          <div className="modal-action justify-end space-x-2">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => dispatch(toggleSettingPopup())}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingPopup;
