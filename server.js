import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Routes
import authRoutes from "./routes/authRoutes.js";
import logoRoutes from "./routes/logoRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";


import { authenticateToken } from "./middleware/authMiddleware.js";


import "./config/db.js"; // just to initialize DB
dotenv.config();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Public 
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);

// Protected 
app.use("/api/logo", authenticateToken, logoRoutes);
app.use("/api/testimonials", authenticateToken, testimonialRoutes);
app.use("/api/projects", authenticateToken, projectRoutes);

app.get("/", (req, res) => res.send("🚀 API is running"));

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
