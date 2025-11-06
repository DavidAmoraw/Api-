import { 
  getAllBlogs, getBlogBySlug, getBlogById, createBlog,updateBlog,deleteBlog
} from "../models/blogModel.js";

// GET all blogs
export const getBlogs = async (req, res) => {
  try {
    const blogs = await getAllBlogs();
    res.json({ success: true, blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// blog by slug
export const getBlogBySlugController = async (req, res) => {
  try {
    const { slug } = req.params;
    const blog = await getBlogBySlug(slug);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// blog by ID
export const getBlogByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ success: false, message: "Invalid blog ID" });

    const blog = await getBlogById(id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    res.json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//new blog
export const addBlog = async (req, res) => {
  try {
    const blog = await createBlog(req.body);
    res.status(201).json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//update blog
export const updateBlogController = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await updateBlog(id, req.body);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Blog not found" });
    res.json({ success: true, message: "Blog updated successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE blog
export const deleteBlogController = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteBlog(id);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Blog not found" });
    res.json({ success: true, message: "Blog deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
