import React, { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import logo from "../assets/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { login, resetAuthSlice } from "../store/slices/authSlice";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const { loading, error, message, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const handleLogin = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("email", email);
    data.append("password", password);
    dispatch(login(data));
  };

  const handleGoogleLogin = async () => {
    try {
      window.location.href = `${import.meta.env.VITE_BACKEND_URL}/api/v1/auth/google`;
    } catch (err) {
      console.error("Google login error:", err);
      toast.error("Google login failed");
    }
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
  }, [dispatch, message, error]);

  if (isAuthenticated) return <Navigate to="/" />;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Section - Form */}
      <div className="w-full md:w-1/2 bg-[#001F3F] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-lg">
          <div className="flex flex-col items-center mb-8">
            <img src={logo} alt="logo" className="h-[250px] w-[250px]" />
            <h2 className="text-2xl font-bold text-[#001F3F]">
              Welcome Back
            </h2>
            <p className="text-sm text-gray-500">
              Login to your account
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                required
              />
            </div>

            <div className="text-right">
              <Link
                to="/password/forgot"
                className="text-sm text-[#003366] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-[#001F3F] text-white rounded-lg hover:bg-[#003366] transition font-semibold shadow-md"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Google Login Button */}
          <div className="flex flex-col items-center mt-6">
            <p className="text-sm text-gray-500 mb-2">
              Or sign in with Google
            </p>
            <button
              onClick={handleGoogleLogin}
              className="flex items-center justify-center w-full border border-gray-300 rounded-lg py-2 px-4 hover:bg-gray-100 transition duration-200"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png"
                alt="Google"
                className="h-5 w-5 mr-3"
              />
              <span className="text-sm font-medium text-gray-700">
                Sign in with Google
              </span>
            </button>
          </div>

          <p className="text-center text-sm mt-4 text-gray-700">
            New here?{" "}
            <Link
              to="/register"
              className="text-[#003366] font-semibold hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="hidden md:flex w-1/2 bg-[#f4f6f8] items-center justify-center px-8">
        <div className="text-center max-w-sm">
          <img
            src={logo}
            alt="Granthamitra"
            className="mx-auto mb-6 opacity-80 h-[250px] w-[250px]"
          />
          <h3 className="text-xl font-semibold text-[#001F3F] mb-2">
            Empowering Citizens, Enhancing Governance, Enriching Lives
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Login;
