import express from "express"
import {login,logout,register, verifyOTP,getUser, forgotPassword,resetPassword, updatePassword} from "../controllers/authController.js"
import { isAuthenticated } from "../middlewares/authMiddleware.js";
// import passport from "passport";
import jwt from "jsonwebtoken";
import passport from "../config/passport.js"  
import dotenv from "dotenv";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import {catchAsyncErrors} from "../middlewares/catchAsyncErrors.js";
dotenv.config();

const router = express.Router();

router.post("/register",register);
router.post("/verify-otp",verifyOTP);
router.post("/login",login);
router.get("/logout",isAuthenticated,logout);
router.get("/me",isAuthenticated, getUser);
router.post("/password/forgot",forgotPassword)
router.put("/password/reset/:token",resetPassword)
router.put("/password/update",isAuthenticated,updatePassword)


// Google OAuth routes
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"],prompt: "select_account" }));
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  catchAsyncErrors(async (req, res, next) => {
    if (!req.user) {
      return next(new ErrorHandler("Google authentication failed", 401));
    }

    // Create JWT for authenticated user
    const token = jwt.sign(
      { id: req.user._id, email: req.user.email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    // Set JWT in HttpOnly cookie so middleware can read it
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production
      sameSite: "lax",
      maxAge: parseInt(process.env.JWT_EXPIRE_MS), // e.g., 7 days in ms
    });

    // Redirect to frontend success page
    res.redirect(`${process.env.FRONTEND_URL}/login/success`);
  })
);
export default router;

