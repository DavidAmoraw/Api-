import db from "../config/db.js";

// Get all partner logos
export const getAllLogos = async () => {
  const [rows] = await db.query("SELECT * FROM Partner_Logo ORDER BY id DESC");
  return rows;
};

// Optional: Add more model methods
export const getLogoById = async (id) => {
  const [rows] = await db.query("SELECT * FROM Partner_Logo WHERE id = ?", [id]);
  return rows[0];
};

export const createLogo = async (src, alt) => {
  const [result] = await db.query(
    "INSERT INTO Partner_Logo (src, alt) VALUES (?, ?)",
    [src, alt]
  );
  return { id: result.insertId, src, alt };
};

export const deleteLogo = async (id) => {
  await db.query("DELETE FROM Partner_Logo WHERE id = ?", [id]);
  return true;
};
