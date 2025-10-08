import { getAllBlogs, getBlogBySlug, createBlog } from "../models/blogModel.js";

// GET /api/blogs
export const getBlogs = async (req, res) => {
  try {
    const blogs = await getAllBlogs();
    res.json({ success: true, blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/blogs/:slug
export const getBlog = async (req, res) => {
  try {
    const { slug } = req.params;
    const blog = await getBlogBySlug(slug);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/blogs
export const addBlog = async (req, res) => {
  try {
    const blog = await createBlog(req.body);
    res.status(201).json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
