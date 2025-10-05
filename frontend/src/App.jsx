// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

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
import { getUser } from "./store/slices/authSlice";
import { fetchAllUsers } from "./store/slices/userSlice";
import { fetchAllBorrowedTickets, fetchUserBorrowedTickets } from "./store/slices/borrowSlice";
import { fetchAllTickets } from "./store/slices/ticketSlice";

const App = () => {
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(getUser());
    dispatch(fetchAllTickets());
    if(isAuthenticated && user ?.role === "Admin"){
      dispatch(fetchAllUsers());
      dispatch(fetchAllBorrowedTickets());
    }
    if(isAuthenticated && user ?.role === "User"){
      dispatch(fetchUserBorrowedTickets());
    }
}, [isAuthenticated]);

  return (
  <Router>
    <Routes>
      <Route path="/" element={isAuthenticated ? <Home /> : <Navigate to="/login" />} />
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />
      <Route path="/password/forgot" element={<ForgotPassword />} />
      <Route path="/otp-verififcation/:email" element={<OTP />} />
      <Route path="/password/reset/:token" element={<ResetPassword />} />
      <Route path="/sidebar" element={<SideBar/>}/>
    </Routes>
    <ToastContainer theme="dark"/>

  </Router>)
};

export default App;