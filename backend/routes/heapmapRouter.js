import express from "express"

import { getComplaintCountsByLocation } from "../controllers/heatmapControllers.js";
const router = express.Router();
import { isAuthenticated } from "../middlewares/authMiddleware.js";
router.get("/fetch-value", isAuthenticated,getComplaintCountsByLocation);


export default router;