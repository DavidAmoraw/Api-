import express from "express";
import { 
  getBlogs, 
  getBlogBySlugController, 
  getBlogByIdController, 
  addBlog,
  updateBlogController,
  deleteBlogController
} from "../controller/blogController.js";

const router = express.Router();

// Public 
router.get("/", getBlogs);                     // GET all blogs
router.get("/slug/:slug", getBlogBySlugController);  // GET by slug
router.get("/id/:id", getBlogByIdController);       // GET by numeric ID

//Protected
router.post("/", addBlog);                     // POST new blog
router.put("/id/:id", updateBlogController);  // PUT update blog
router.delete("/id/:id", deleteBlogController); // DELETE blog

export default router;
