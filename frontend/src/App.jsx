import React, { useEffect } from "react";
import {BrowserRouter as Router, Routes, Route, Navigate} from"react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import ForgotPassword from "./pages/ForgotPassword"
import OTP from "./pages/OTP"
import ResetPassword from "./pages/ResetPassword"
import {ToastContainer} from "react-toastify"
import SideBar from "./layout/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./store/slices/authSlice.js";
import { fetchAllUsers } from "./store/slices/userSlice.js";
import { fetchAllAssignedTickets, fetchUserAssignedTickets } from "./store/slices/assignSlice.js";
import { fetchAllTickets } from "./store/slices/ticketSlice.js";
import { UseAppContext } from "../context/AppContext";
import LoginSuccess from "./pages/LoginSuccess";
const App = () => {
  const {theme}=UseAppContext()
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(getUser());
    dispatch(fetchAllTickets());
    if(isAuthenticated && user ?.role === "Admin"){
      dispatch(fetchAllUsers());
      dispatch(fetchAllAssignedTickets());
    }
    if(isAuthenticated && user ?.role === "Staff"){
      dispatch(fetchUserAssignedTickets());
    }
}, [isAuthenticated]);

  return (
    <div data-theme={theme}>
  <Router>
    <Routes>
      <Route path="/" element={isAuthenticated ? <Home /> : <Navigate to="/login" />} />
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />
      <Route path="/password/forgot" element={<ForgotPassword />} />
      <Route path="/otp-verififcation/:email" element={<OTP />} />
      <Route path="/password/reset/:token" element={<ResetPassword />} />
      <Route path="/sidebar" element={<SideBar/>}/>
      <Route path="/login/success" element={<LoginSuccess />} />
    </Routes>
    <ToastContainer theme={theme === "dark" ? "dark" : "light"} />


  </Router>

    </div>)
};

export default App;