import React, { useState } from "react";
import placeHolder from "../assets/placeholder.jpg";
import keyIcon from "../assets/key.png";
import { useDispatch, useSelector } from "react-redux";
import { addNewAdmin } from "../store/slices/userSlice";
import { toggleAddNewAdminPopup } from "../store/slices/popupSlice.js";

const AddNewAdmin = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.user);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("");

  // Handle avatar image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setAvatarPreview(reader.result);
      reader.readAsDataURL(file);
      setAvatar(file);
    }
  };

  // Handle form submission
  const handleAddNewAdmin = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("avatar", avatar);
    dispatch(addNewAdmin(formData));
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box relative max-w-lg">
        {/* Close button */}
        <button
          onClick={() => dispatch(toggleAddNewAdminPopup())}
          className="btn btn-sm btn-circle absolute right-4 top-4"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="avatar">
            <div className="w-12 rounded-lg ring ring-primary ring-offset-base-100 ring-offset-2">
              <img src={keyIcon} alt="key-icon" />
            </div>
          </div>
          <h3 className="text-xl font-bold">Add New Admin</h3>
        </div>

        {/* Form */}
        <form onSubmit={handleAddNewAdmin} className="space-y-4">
          {/* Avatar upload */}
          <div className="flex justify-center">
            <label htmlFor="avatarInput" className="cursor-pointer">
              <div className="avatar">
                <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img
                    src={avatarPreview || placeHolder}
                    alt="avatar"
                    className="object-cover"
                  />
                </div>
              </div>
              <input
                type="file"
                id="avatarInput"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>

          {/* Name */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Name</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Admin's Name"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Email */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Email</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin's Email"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Password */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Password</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin's Password"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Action buttons */}
          <div className="modal-action justify-end">
            <button
              type="button"
              onClick={() => dispatch(toggleAddNewAdminPopup())}
              className="btn btn-outline"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`btn btn-primary ${loading ? "loading" : ""}`}
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNewAdmin;
