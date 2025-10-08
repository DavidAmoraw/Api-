import { getAllProjects, getProjectById } from "../models/projectModel.js";

// GET all projects
export const getProjects = async (req, res) => {
  try {
    const projects = await getAllProjects();
    res.json({ success: true, projects });
  } catch (err) {
    console.error("Error fetching all projects:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET single project by ID
export const getProjectByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({ success: false, message: "Invalid project ID" });
    }

    const project = await getProjectById(id);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    res.json({ success: true, project });
  } catch (err) {
    console.error("Error fetching project by ID:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST new project (not implemented yet)
export const addProject = (req, res) => {
  res.status(501).json({ success: false, message: "Not implemented yet" });
};
