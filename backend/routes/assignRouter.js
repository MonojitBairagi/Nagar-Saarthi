import express from "express"
import {
    assignedTickets,
    getAssignedTicketsForAdmin,
    recordAssignedTicket,
    completeAssignTicket,
} from "../controllers/assignControllers.js"

import{
    isAuthenticated,
    isAuthorized,
} from "../middlewares/authMiddleware.js"




const router = express.Router();

router.post("/record-assign-ticket/:ticketId",isAuthenticated,isAuthorized("Admin"),recordAssignedTicket);

router.get("/assigned-tickets-by-users",isAuthenticated,isAuthorized("Admin", "Staff"),getAssignedTicketsForAdmin)

router.get("/my-assigned-tickets",isAuthenticated,assignedTickets);

router.put("/complete-assigned-ticket/:ticketId",
    isAuthenticated,
    completeAssignTicket
)

export default router;

