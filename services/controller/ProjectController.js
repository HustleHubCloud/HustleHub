const projectService = require("../service/ProjectService.js");

// Get all projects
const getAllProjects = async (req, res) => {
  try {
    const projects = await projectService.getAllProjects();
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching projects', error: err });
  }
};

// Create a new project
const createProject = async (req, res) => {
  try {
    const project = await projectService.createProject(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Error creating project', error: err });
  }
};

// Get project details by ID
const getProjectById = async (req, res) => {
  try {
    const project = await projectService.getProjectById(req.params.projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching project details', error: err });
  }
};

// Update project budget
const updateProjectBasicDetail = async (req, res) => {
  try {
    const project = await projectService.updateProjectBasicDetail(req.params.projectId, req.body);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Error updating project budget', error: err });
  }
};

// Delete project
const deleteProject = async (req, res) => {
  try {
    const project = await projectService.deleteProject(req.params.projectId, req.body.reason);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting project', error: err });
  }
};

module.exports = {
  getAllProjects,
  createProject,
  getProjectById,
  updateProjectBasicDetail,
  updateProjectBudget,
  updateProjectDeadline,
  updateProjectStatus,
  cancelProject,
  deleteProject
};
