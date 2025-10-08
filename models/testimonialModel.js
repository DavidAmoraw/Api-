import db from "../config/db.js";

// Get all testimonials
export const getAllTestimonials = async () => {
  const [rows] = await db.query("SELECT * FROM Testimonials ORDER BY id DESC");
  return rows;
};

// Get testimonial by ID
export const getTestimonialById = async (id) => {
  const [rows] = await db.query("SELECT * FROM Testimonials WHERE id = ?", [id]);
  return rows[0];
};

// Create new testimonial
export const createTestimonial = async ({ quote, author, title, company, image, rating }) => {
  const [result] = await db.query(
    "INSERT INTO Testimonials (quote, author, title, company, image, rating) VALUES (?, ?, ?, ?, ?, ?)",
    [quote, author, title, company, image, rating]
  );
  return { id: result.insertId, quote, author, title, company, image, rating };
};

// Update testimonial
export const updateTestimonial = async (id, { quote, author, title, company, image, rating }) => {
  await db.query(
    "UPDATE Testimonials SET quote=?, author=?, title=?, company=?, image=?, rating=? WHERE id=?",
    [quote, author, title, company, image, rating, id]
  );
  return { id, quote, author, title, company, image, rating };
};

// Delete testimonial
export const deleteTestimonial = async (id) => {
  await db.query("DELETE FROM Testimonials WHERE id = ?", [id]);
  return true;
};
