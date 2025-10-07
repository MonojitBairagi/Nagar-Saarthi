import express from "express";
import { monthlyAnalysis, pdfDownload } from "../controllers/analysisControllers.js";
const router = express.Router();
import { isAuthenticated } from "../middlewares/authMiddleware.js"; 
router.get("/monthly-data", isAuthenticated, monthlyAnalysis);
router.get("/download-pdf", isAuthenticated, pdfDownload);
export default router;