import dns from "node:dns";
dns.setServers(["8.8.8.8","8.8.4.4"]);

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRouter.js";


dotenv.config();
const app=express();
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

app.use("/api/documents",documentRoutes);

const PORT = process.env.PORT|| 5000;
connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`server running on ${PORT}`);
    });
});