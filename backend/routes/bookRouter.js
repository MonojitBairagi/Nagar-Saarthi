import {isAuthenticated,isAuthorized} from "../middlewares/authMiddleware.js"
import {addBook,deleteBook,getAllBooks, updateBookStatus} from "../controllers/bookController.js"
import { upload } from "../middlewares/multer.js";
import express from "express"

const router = express.Router();

router.post("/add",isAuthenticated,isAuthorized("Admin", "User"),addBook);
router.get("/all",isAuthenticated,getAllBooks);
router.delete("/delete/:bookId",isAuthenticated,isAuthorized("Admin"),deleteBook);
router.post("/add", isAuthenticated, upload.single("bookImage"), addBook);
router.put("/admin/update-status/:bookId", isAuthenticated, isAuthorized("Admin"), updateBookStatus);


export default router;
