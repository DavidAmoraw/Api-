import express from "express";
import { 
  getProjects,getProjectByIdController,addProject,updateProject,deleteProject
}from "../controller/projectController.js";

const router = express.Router();
router.get("/", getProjects);
router.get("/:id", getProjectByIdController);
router.post("/", addProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

export default router;
