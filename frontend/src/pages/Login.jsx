import React, { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import logo from "../assets/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { login, resetAuthSlice } from "../store/slices/authSlice.js";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const { loading, error, message, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  // Handle form submission for login
  const handleLogin = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("email", email);
    data.append("password", password);
    dispatch(login(data));
  };

  // Redirect to backend Google OAuth login
  const handleGoogleLogin = async () => {
    try {
      window.location.href = `${import.meta.env.VITE_BACKEND_URL}/api/v1/auth/google`;
    } catch (err) {
      console.error("Google login error:", err);
      toast.error("Google login failed");
    }
  };

  // Handle toast notifications for messages or errors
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

  // Redirect if already logged in
  if (isAuthenticated) return <Navigate to="/" />;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-base-200 text-base-content transition-all duration-300">
      {/* LEFT SECTION: Login Form */}
      <div className="w-full md:w-1/2 bg-base-100 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-base-100 p-10 rounded-2xl shadow-xl border border-base-300">
          <div className="flex flex-col items-center mb-8">
            <img src={logo} alt="logo" className="h-40 w-40 mb-2" />
            <h2 className="text-3xl font-bold text-primary">Welcome Back</h2>
            <p className="text-sm opacity-80">Login to your account</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Email</span>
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

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Password</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="input input-bordered w-full"
                required
              />
              <label className="label justify-end">
                <Link
                  to="/password/forgot"
                  className="label-text-alt text-primary hover:underline"
                >
                  Forgot Password?
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Google Login */}
          <div className="divider">OR</div>
          <button
            onClick={handleGoogleLogin}
            className="btn btn-outline w-full flex items-center justify-center gap-2"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png"
              alt="Google"
              className="h-5 w-5"
            />
            Sign in with Google
          </button>

          {/* Register Link */}
          <p className="text-center text-sm mt-4">
            New here?{" "}
            <Link
              to="/register"
              className="text-primary font-semibold hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT SECTION: Logo + Slogan */}
      <div className="hidden md:flex w-1/2 bg-base-300 items-center justify-center px-8 transition-all duration-300">
        <div className="text-center max-w-sm">
          <img src={logo} alt="Nagar Saarthi" className="mx-auto mb-6 opacity-80 h-[250px] w-[250px]" />
          <h3 className="text-xl font-semibold text-[#001F3F] mb-2">
            Empowering Citizens, Enhancing Governance, Enriching Lives
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Login;
