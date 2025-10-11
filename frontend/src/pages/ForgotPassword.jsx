import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { forgotPassword, resetAuthSlice } from "../store/slices/authSlice.js";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const { loading, error, message, isAuthenticated } = useSelector((state) => state.auth);

  // Handle form submission
  const handleForgotPassword = (e) => {
    e.preventDefault();
    dispatch(forgotPassword(email));
  };

  // Show toast messages for success/error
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

  // Redirect if already logged in
  if (isAuthenticated) return <Navigate to="/" />;

  return (
    <div className="flex min-h-screen">
      {/* LEFT SECTION - branding */}
      <div className="hidden md:flex w-1/2 bg-base-200 text-base-content flex-col items-center justify-center px-8 py-12 transition-all duration-300">
        <img src={logo} alt="logo" className="mb-12 h-64 w-64 object-contain" />
        <h3 className="text-lg text-center max-w-md leading-8 font-medium">
          Empowering Citizens, Enhancing Governance, Enriching Lives
        </h3>
      </div>

      {/* RIGHT SECTION - form */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-base-100 px-6 py-12 relative transition-all duration-300">
        {/* Back to login link */}
        <Link
          to="/login"
          className="absolute top-6 left-6 text-primary hover:underline text-sm font-medium"
        >
          ← Back to Login
        </Link>

        <div className="w-full max-w-md bg-base-100 rounded-2xl shadow-xl p-8 border border-base-300">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img src={logo} alt="logo" className="h-40 w-40 object-contain" />
          </div>

          {/* Form heading */}
          <h2 className="text-2xl font-bold text-center text-primary">
            Forgot Password
          </h2>
          <p className="text-sm opacity-80 text-center mb-6">
            Please enter your email to receive a reset link.
          </p>

          {/* Forgot password form */}
          <form onSubmit={handleForgotPassword}>
            <div className="form-control w-full mb-4">
              <label className="label">
                <span className="label-text font-medium">Email Address</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input input-bordered w-full"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full mt-2"
            >
              {loading ? "Sending..." : "Reset Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
