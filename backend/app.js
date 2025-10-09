import express from "express";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDB } from "./database/db.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import authRouter from "./routes/authRouter.js";
import ticketRouter from "./routes/ticketRouter.js"
import assignRouter from "./routes/assignRouter.js"
import userRouter from "./routes/userRouter.js"
import expressFileupload from "express-fileupload"
import { removeUnverifiedAccounts } from "./services/removeUnverifiedAccounts.js";
import heatMapRouter from "./routes/heapmapRouter.js";
import passport from "./config/passport.js";
import analysisRouter from "./routes/monthlyAnalysisRouter.js";
export const app = express();


config();


app.use(cors({
    origin: [process.env.FRONTEND_URL, process.env.BACKEND_URL] ,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));



app.use(passport.initialize());

app.use(cookieParser()); // 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(expressFileupload({
     useTempFiles:true,
     tempFileDir:"/tmp/"
}))


app.use("/api/v1/auth", authRouter);
app.use("/api/v1/ticket", ticketRouter);
app.use("/api/v1/assign", assignRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/heatmap",heatMapRouter);
app.use("/api/v1/analysis",analysisRouter);

removeUnverifiedAccounts();
connectDB();


app.use(errorMiddleware);

app.get("/", (req, res) => {
    res.send("API WORKING");
})


