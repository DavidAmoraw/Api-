import { 
  getAllProjects, 
  getProjectById, 
  addProject as addProjectModel,
  updateProject as updateProjectModel,
  deleteProject as deleteProjectModel
} from "../models/projectModel.js";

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

//  project by ID
export const getProjectByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ success: false, message: "Invalid project ID" });

    const project = await getProjectById(id);
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });

    res.json({ success: true, project });
  } catch (err) {
    console.error("Error fetching project by ID:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

export const addProject = async (req, res) => {
  try {
    const { name, summary, details, location, website, logo_url, overview_image_url } = req.body;
    if (!name || !summary) return res.status(400).json({ success: false, message: "Name and summary are required" });

    const result = await addProjectModel({ name, summary, details, location, website, logo_url, overview_image_url });

    res.status(201).json({
      success: true,
      message: "Project added successfully",
      projectId: result.insertId
    });
  } catch (err) {
    console.error("Error adding project:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
};

// update project
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, summary, details, location, website, logo_url, overview_image_url } = req.body;

    const result = await updateProjectModel(id, { name, summary, details, location, website, logo_url, overview_image_url });
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Project not found" });

    res.json({ success: true, message: "Project updated successfully" });
  } catch (err) {
    console.error("Error updating project:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
};

// DELETE project
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteProjectModel(id);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Project not found" });

    res.json({ success: true, message: "Project deleted successfully" });
  } catch (err) {
    console.error("Error deleting project:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
};
