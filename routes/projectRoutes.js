import express from "express";
import {
  getProjects,
  getProjectByIdController,
  addProject,
} from "../controller/projectController.js";

const router = express.Router();

// GET all projects
router.get("/", getProjects);

// GET single project by ID
router.get("/:id", getProjectByIdController);

// POST new project
router.post("/", addProject);

export default router;
