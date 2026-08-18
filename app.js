import express from "express";
import cors from "cors";
import userRouter from "./routes/user.routes.js";

const app = express();  

// 1. CORS Middleware (Frontend-Backend connection ke liye)
app.use(cors({
    origin: "*", // Local development aur testing ke liye sabhi origins allow karta hai
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

// 2. Request Body Parser
app.use(express.json());

// 3. Serve Static Frontend Files (public folder se index.html, style.css, script.js)
app.use(express.static("public")); 

// 4. API Routes
app.use("/api", userRouter);

export default app;