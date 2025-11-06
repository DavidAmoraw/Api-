import db from "../config/db.js";


export const getAllTestimonials = async () => {
  const [rows] = await db.query("SELECT * FROM testimonials ORDER BY id DESC");
  return rows;
};
export const getTestimonialById = async (id) => {
  const [rows] = await db.query("SELECT * FROM testimonials WHERE id = ?", [id]);
  return rows[0];
};
export const createTestimonial = async ({ quote, author, title, company, image, rating }) => {
  const [result] = await db.query(
    `INSERT INTO testimonials (quote, author, title, company, image, rating, created_at)
     VALUES (?, ?, ?, ?, ?, ?, NOW())`,
    [quote, author, title, company, image, rating]
  );
  return { id: result.insertId, quote, author, title, company, image, rating };
};
export const updateTestimonial = async (id, { quote, author, title, company, image, rating }) => {
  await db.query(
    `UPDATE testimonials 
     SET quote=?, author=?, title=?, company=?, image=?, rating=?, updated_at=NOW() 
     WHERE id=?`,
    [quote, author, title, company, image, rating, id]
  );
  return { id, quote, author, title, company, image, rating };
};
export const deleteTestimonial = async (id) => {
  await db.query("DELETE FROM testimonials WHERE id = ?", [id]);
  return true;
};
