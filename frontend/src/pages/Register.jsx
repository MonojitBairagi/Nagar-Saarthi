import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { resetAuthSlice, register } from "../store/slices/authSlice.js";
import { toast } from "react-toastify";

const Register = () => {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigateTo = useNavigate();

  const { loading, error, message, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  // Handle registration form submission
  const handleRegister = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", name);
    data.append("email", email);
    data.append("password", password);
    dispatch(register(data));
  };

  // Handle side effects: redirect on success, show error toast
  useEffect(() => {
    if (message) {
      navigateTo(`/otp-verififcation/${email}`); // Navigate to OTP verification
    }
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice()); // Reset slice after error
    }
  }, [dispatch, error, loading, message, navigateTo, email]);

  // Redirect if already authenticated
  if (isAuthenticated) return <Navigate to={"/"} />;

  return (
    <div className="flex min-h-screen">
      {/* LEFT PANEL: Info / Sign-in prompt */}
      <div className="hidden md:flex flex-col justify-center items-center w-1/2 bg-base-300 text-center p-8">
        <img src={logo} alt="logo" className="mb-12 h-64 w-64" />
        <h2 className="text-2xl font-bold text-primary">Already have an account?</h2>
        <p className="text-base-content mt-2 mb-6">
          Log in to enter your citizen portal.
        </p>
        <Link className="btn btn-outline btn-primary" to="/login">
          Sign In
        </Link>
      </div>

      {/* RIGHT PANEL: Registration Form */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-base-200 p-8">
        <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
          <div className="flex justify-center mb-6">
            <img src={logo} alt="logo" className="h-64 w-64" />
          </div>

          <h2 className="text-2xl font-bold text-center text-primary">
            Create Your Account
          </h2>
          <p className="text-sm text-center text-base-content mb-6">
            Sign up to access your citizen portal.
          </p>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Full Name</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Pandala Govind"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Email</span>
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

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="input input-bordered w-full"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>

          <p className="mt-4 text-sm text-center text-base-content">
            Already registered?{" "}
            <Link
              to="/login"
              className="link link-primary font-medium hover:underline"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
