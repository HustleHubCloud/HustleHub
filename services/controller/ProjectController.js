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

// Update project budget
const updateProjectBudget = async (req, res) => {
  try {
    const project = await projectService.updateProjectBudget(req.params.projectId, req.body.budget);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Error updating project budget', error: err });
  }
};

// Update project deadline
const updateProjectDeadline = async (req, res) => {
  try {
    const project = await projectService.updateProjectDeadline(req.params.projectId, req.body.deadline);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Error updating project deadline', error: err });
  }
};

// Update project status
const updateProjectStatus = async (req, res) => {
  try {
    const project = await projectService.updateProjectStatus(req.params.projectId, req.body.status);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Error updating project status', error: err });
  }
};

// Cancel project
const cancelProject = async (req, res) => {
  try {
    const project = await projectService.cancelProject(req.params.projectId, req.body.reason);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Error canceling project', error: err });
  }
};

// Delete project
const deleteProject = async (req, res) => {
  try {
    const project = await projectService.deleteProject(req.params.projectId);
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
