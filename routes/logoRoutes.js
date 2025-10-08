import express from "express";
import { getLogo, getSingleLogo, addLogo, removeLogo } from "../controller/LogoController.js";

const router = express.Router();

router.get("/", getLogo);          // GET all logos
router.get("/:id", getSingleLogo); // GET single logo
router.post("/", addLogo);         // POST new logo
router.delete("/:id", removeLogo); // DELETE logo

//api/logo

export default router;
