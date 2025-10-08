
import { createLogo, deleteLogo, getAllLogos, getLogoById } from "../models/logoModel.js";


export const getLogo = async (req, res) => {
  try {
    const rows = await getAllLogos();
    res.json({ success: true, rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getSingleLogo = async (req, res) => {
  try {
    const { id } = req.params;
    const logo = await getLogoById(id);
    if (!logo) return res.status(404).json({ success: false, message: "Logo not found" });
    res.json({ success: true, logo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const addLogo = async (req, res) => {
  try {
    const { src, alt } = req.body;
    if (!src || !alt) return res.status(400).json({ success: false, message: "Missing fields" });

    const newLogo = await createLogo(src, alt);
    res.status(201).json({ success: true, logo: newLogo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const removeLogo = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteLogo(id);
    res.json({ success: true, message: "Logo deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};