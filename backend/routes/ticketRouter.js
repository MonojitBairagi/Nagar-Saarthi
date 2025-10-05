import {isAuthenticated,isAuthorized} from "../middlewares/authMiddleware.js"
import {addTicket,deleteTicket,getAllTickets, updateTicketStatus, getMyTickets} from "../controllers/ticketController.js"
import { upload } from "../middlewares/multer.js";
import express from "express"

const router = express.Router();

router.post("/add",isAuthenticated,isAuthorized("Admin", "User"),addTicket);
router.get("/all",isAuthenticated,getAllTickets);
router.delete("/delete/:ticketId",isAuthenticated,isAuthorized("Admin"),deleteTicket);
router.post("/add", isAuthenticated, upload.single("ticketImage"), addTicket);
router.put("/admin/update-status/:ticketId", isAuthenticated, isAuthorized("Admin"), updateTicketStatus);
router.get("/mytickets", isAuthenticated, getMyTickets);


export default router;
