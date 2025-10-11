import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { otpVerification, resetAuthSlice } from "../store/slices/authSlice.js";
import { toast } from "react-toastify";
import { Link, useParams, Navigate } from "react-router-dom";

const OTP = () => {
  const { email } = useParams(); // Get email from URL params
  const [otp, setOtp] = useState(""); // OTP input state
  const dispatch = useDispatch();

  const { loading, error, message, isAuthenticated } = useSelector(state => state.auth);

  // Handle OTP verification submission
  const handleOtpVerification = (e) => {
    e.preventDefault();
    dispatch(otpVerification(email, otp));
  };

  // Display success/error messages and reset slice
  useEffect(() => {
    if (message) toast.success(message);
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, isAuthenticated, error, loading, message]);

  // Redirect if already logged in
  if (isAuthenticated) return <Navigate to={"/"} />;

  return (
    <div className="flex min-h-screen">
      {/* LEFT Panel: OTP Verification Form */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-base-200 p-6 relative">
        <Link
          to={"/register"}
          className="absolute top-6 left-6 link link-hover text-sm"
        >
          ← Back to Register
        </Link>

        <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
          <div className="flex justify-center mb-4">
            <img src={logo} alt="logo" className="h-64 w-64" />
          </div>

          <h2 className="text-2xl font-bold text-center text-primary">
            Check your Mailbox
          </h2>
          <p className="text-sm text-center text-base-content mb-6">
            We've sent an OTP to your email. Please enter it below.
          </p>

          <form onSubmit={handleOtpVerification} className="space-y-4">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Enter OTP</span>
              </label>
              <input
                type="number"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="XXXXXX"
                className="input input-bordered w-full"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? "Verifying..." : "VERIFY"}
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT Panel: Info / Call-to-action for new users */}
      <div className="hidden md:flex flex-col justify-center items-center w-1/2 bg-base-300 text-center p-8">
        <img src={logo} alt="logo" className="mb-6 h-64 w-64" />
        <h2 className="text-2xl font-bold text-primary">New here?</h2>
        <p className="text-base-content mt-2 mb-6">
          Sign up and start managing your library today.
        </p>
        <Link
          to={"/register"}
          className="btn btn-outline btn-primary"
        >
          SIGN UP
        </Link>
      </div>
    </div>
  );
};

export default OTP;
