import {
    getAllTestimonials,
    getTestimonialById,
    createTestimonial,
    updateTestimonial,
    deleteTestimonial,
  } from "../models/testimonialModel.js";
  
  // Get all testimonials
  export const getTestimonials = async (req, res) => {
    try {
      const testimonials = await getAllTestimonials();
      res.json({ success: true, testimonials });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };
  
  // Get one testimonial by ID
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
  
  // Create testimonial
  export const addTestimonial = async (req, res) => {
    try {
      const { quote, author, title, company, image, rating } = req.body;
      if (!quote || !author)
        return res.status(400).json({ success: false, message: "Quote and author are required" });
  
      const newTestimonial = await createTestimonial({ quote, author, title, company, image, rating });
      res.status(201).json({ success: true, testimonial: newTestimonial });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };
  
  // Update testimonial
  export const editTestimonial = async (req, res) => {
    try {
      const { id } = req.params;
      const { quote, author, title, company, image, rating } = req.body;
  
      const existing = await getTestimonialById(id);
      if (!existing) return res.status(404).json({ success: false, message: "Not found" });
  
      const updated = await updateTestimonial(id, { quote, author, title, company, image, rating });
      res.json({ success: true, testimonial: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };
  
  // Delete testimonial
  export const removeTestimonial = async (req, res) => {
    try {
      const { id } = req.params;
      await deleteTestimonial(id);
      res.json({ success: true, message: "Testimonial deleted" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };
  