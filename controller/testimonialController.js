import {
  getAllTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "../models/testimonialModel.js";

//  Get all testimonials
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await getAllTestimonials();
    res.json({ success: true, testimonials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//  Get single testimonial by ID
export const getSingleTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const testimonial = await getTestimonialById(id);
    if (!testimonial)
      return res.status(404).json({ success: false, message: "Testimonial not found" });
    res.json({ success: true, testimonial });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//  Create new testimonial
export const addTestimonial = async (req, res) => {
  try {
    const { quote, author, title, company, image, rating } = req.body;
    if (!quote || !author)
      return res.status(400).json({ success: false, message: "Quote and author are required" });

    if (rating && (rating < 1 || rating > 5))
      return res.status(400).json({ success: false, message: "Rating must be between 1 and 5" });

    const newTestimonial = await createTestimonial({
      quote,
      author,
      title,
      company,
      image,
      rating,
    });
    res.status(201).json({ success: true, testimonial: newTestimonial });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//  Update testimoniale
export const editTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { quote, author, title, company, image, rating } = req.body;

    const existing = await getTestimonialById(id);
    if (!existing)
      return res.status(404).json({ success: false, message: "Testimonial not found" });

    const updated = await updateTestimonial(id, {
      quote,
      author,
      title,
      company,
      image,
      rating,
    });
    res.json({ success: true, testimonial: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//  Delete tetimonial
export const removeTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteTestimonial(id);
    res.json({ success: true, message: "Testimonial deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
