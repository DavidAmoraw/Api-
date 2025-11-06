import express from "express";
import {addTestimonial,editTestimonial,getSingleTestimonial,getTestimonials, removeTestimonial,
} from "../controller/testimonialController.js";

const router = express.Router();

router.get("/", getTestimonials);          // GET all
router.get("/:id", getSingleTestimonial);  // GET by ID
router.post("/", addTestimonial);          // CREATE
router.put("/:id", editTestimonial);       // UPDATE
router.delete("/:id", removeTestimonial);  // DELETE

export default router;
