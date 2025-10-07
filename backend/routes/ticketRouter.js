import {isAuthenticated,isAuthorized} from "../middlewares/authMiddleware.js"
import {addTicket,deleteTicket,getAllTickets, updateTicketStatus, getMyTickets} from "../controllers/ticketController.js"
import { upload } from "../middlewares/multer.js";
import express from "express"

const router = express.Router();

router.post("/add",isAuthenticated,isAuthorized("Admin", "User"),upload.single("ticketImage"),addTicket);
router.get("/all",isAuthenticated,getAllTickets);
router.delete("/delete/:ticketId",isAuthenticated,isAuthorized("Admin"),deleteTicket);
router.put("/update-status/:ticketId", isAuthenticated, isAuthorized("Admin", "Staff"), updateTicketStatus);
router.get("/mytickets", isAuthenticated, getMyTickets);


export default router;
