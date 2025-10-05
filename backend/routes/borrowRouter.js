import express from "express"
import {
    borrowedTickets,
    getBorrowedTicketsForAdmin,
    recordBorrowedTicket,
    returnBorrowTicket,
} from "../controllers/borrowControllers.js"

import{
    isAuthenticated,
    isAuthorized,
} from "../middlewares/authMiddleware.js"




const router = express.Router();

router.post("/record-borrow-ticket/:ticketId",isAuthenticated,isAuthorized("Admin"),recordBorrowedTicket);

router.get("/borrowed-tickets-by-users",isAuthenticated,isAuthorized("Admin", "User"),getBorrowedTicketsForAdmin)

router.get("/my-borrowed-tickets",isAuthenticated,borrowedTickets);

router.put("/return-borrowed-ticket/:ticketId",
    isAuthenticated,
    isAuthorized("Admin"),
    returnBorrowTicket
)

export default router;

