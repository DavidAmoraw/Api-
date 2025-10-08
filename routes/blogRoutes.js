import express from "express";
import { getBlogs, getBlog, addBlog } from "../controller/blogController.js"

const router = express.Router();

router.get("/", getBlogs);       // GET all blogs
router.get("/:slug", getBlog);   // GET single blog by slug
router.post("/", addBlog);       // Create new blog

export default router;
