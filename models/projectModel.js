import db from "../config/db.js";

// GETall project
export const getAllProjects = async () => {
  const [projects] = await db.query("SELECT * FROM projects ORDER BY id DESC");

  for (let project of projects) {
    const projectId = project.id;

    const [technologies] = await db.query("SELECT technology FROM technologies WHERE project_id = ?", [projectId]);
    const [deliverables] = await db.query("SELECT title, description FROM deliverables WHERE project_id = ?", [projectId]);
    const [impact_points] = await db.query("SELECT point FROM impact_points WHERE project_id = ?", [projectId]);
    const [testimonials] = await db.query("SELECT name, position, comment, image_url FROM project_testimonials WHERE project_id = ?", [projectId]);
    const [cta_buttons] = await db.query("SELECT label, link FROM cta_buttons WHERE project_id = ?", [projectId]);

    project.overview = {
      summary: project.summary,
      details: project.details,
      location: project.location,
      website: project.website,
      technologies: technologies.map(t => t.technology),
      images: { logo: project.logo_url, overview: project.overview_image_url }
    };

    project.deliverables = deliverables.map(d => ({ title: d.title, description: d.description }));
    project.impact = { title: "Impact and Value", points: impact_points.map(i => i.point) };
    project.testimonials = testimonials.map(t => ({ name: t.name, position: t.position, comment: t.comment, image: t.image_url }));
    project.cta = { title: "Ready to Transform Your Business?", subtitle: "Let us help you take your ideas from concept to reality.", buttons: cta_buttons.map(b => ({ label: b.label, link: b.link })) };

    delete project.summary;
    delete project.details;
    delete project.location;
    delete project.website;
    delete project.logo_url;
    delete project.overview_image_url;
  }

  return projects;
};

// GET project by ID
export const getProjectById = async (id) => {
  const [rows] = await db.query("SELECT * FROM projects WHERE id = ?", [id]);
  const project = rows[0];
  if (!project) return null;

  const [technologies] = await db.query("SELECT technology FROM technologies WHERE project_id = ?", [id]);
  const [deliverables] = await db.query("SELECT title, description FROM deliverables WHERE project_id = ?", [id]);
  const [impact_points] = await db.query("SELECT point FROM impact_points WHERE project_id = ?", [id]);
  const [testimonials] = await db.query("SELECT name, position, comment, image_url FROM project_testimonials WHERE project_id = ?", [id]);
  const [cta_buttons] = await db.query("SELECT label, link FROM cta_buttons WHERE project_id = ?", [id]);

  return {
    name: project.name,
    overview: {
      summary: project.summary,
      details: project.details,
      location: project.location,
      website: project.website,
      technologies: technologies.map(t => t.technology),
      images: { logo: project.logo_url, overview: project.overview_image_url }
    },
    deliverables: deliverables.map(d => ({ title: d.title, description: d.description })),
    impact: { title: "Impact and Value", points: impact_points.map(i => i.point) },
    testimonials: testimonials.map(t => ({ name: t.name, position: t.position, comment: t.comment, image: t.image_url })),
    cta: { title: "Ready to Transform Your Business?", subtitle: "Let us help you take your ideas from concept to reality.", buttons: cta_buttons.map(b => ({ label: b.label, link: b.link })) }
  };
};

// ADD new project
export const addProject = async ({ name, summary, details, location, website, logo_url, overview_image_url }) => {
  const [result] = await db.execute(
    `INSERT INTO projects (name, summary, details, location, website, logo_url, overview_image_url)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, summary, details, location, website, logo_url, overview_image_url]
  );
  return result;
};

// UPDATE project
export const updateProject = async (id, { name, summary, details, location, website, logo_url, overview_image_url }) => {
  const [result] = await db.execute(
    `UPDATE projects SET name = ?, summary = ?, details = ?, location = ?, website = ?, logo_url = ?, overview_image_url = ? WHERE id = ?`,
    [name, summary, details, location, website, logo_url, overview_image_url, id]
  );
  return result;
};

// DELETE project
export const deleteProject = async (id) => {
  const [result] = await db.execute("DELETE FROM projects WHERE id = ?", [id]);
  return result;
};
