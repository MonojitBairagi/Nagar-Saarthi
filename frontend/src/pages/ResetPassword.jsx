import React, { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import logo from "../assets/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { resetAuthSlice, resetPassword } from "../store/slices/authSlice.js";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { token } = useParams();
  const dispatch = useDispatch();

  const { loading, error, message, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const handleResetPassword = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("password", password);
    formData.append("confirmPassword", confirmPassword);
    // dispatch(resetPassword(formData, token));
    dispatch(resetPassword({ password, confirmPassword }, token));
  };

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(resetAuthSlice());
    }
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, error, message]);

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className="flex min-h-screen">
      {/* LEFT SECTION */}
      <div className="hidden md:flex w-1/2 bg-base-300 text-base-content flex-col justify-center items-center px-8 py-12">
        <img src={logo} alt="logo" className="mb-12 h-64 w-64" />
        <h3 className="text-xl text-center max-w-md leading-8">
          Empowering Citizens, Enhancing Governance, Enriching Lives
        </h3>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-base-200 px-6 py-12 relative">
        <Link
          to="/password/forgot"
          className="absolute top-6 left-6 link link-primary text-sm"
        >
          ← Back to Forgot
        </Link>

        <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
          <div className="flex justify-center mb-6">
            <img src={logo} alt="logo" className="h-64 w-64" />
          </div>

          <h2 className="text-2xl font-bold text-center text-primary">
            Reset Password
          </h2>
          <p className="text-sm text-center text-base-content mb-6">
            Please enter and confirm your new password.
          </p>

          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">New Password</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New password"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Confirm Password</span>
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="input input-bordered w-full"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? "Resetting..." : "RESET PASSWORD"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
