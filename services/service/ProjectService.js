const Project = require("../model/ProjectModel.js");

// Service to get all projects
const getAllProjects = async () => {
  return await Project.find();
};

// Service to create a new project
const createProject = async (projectData) => {
  const project = new Project(projectData);
  return await project.save();
};

// Service to get project details by ID
const getProjectById = async (projectId) => {
  return await Project.findById(projectId);
};

// Service to update project budget
const updateProjectBasicDetail = async (projectId, project) => {
  // Validate and sanitize data
  if (typeof project.budget !== 'Number') {
    project.budget = Number(project.budget);
  }

  // Ensure project.budget is valid
  if (isNaN(project.budget)) {
    throw new Error('Invalid budget value');
  }

  // Update the project
  return await Project.findByIdAndUpdate(
    projectId,
    project,
    { new: true, runValidators: true }
  );
};


// Service to update project budget
const updateProjectBudget = async (projectId, budget) => {
  return await Project.findByIdAndUpdate(projectId, { budget }, { new: true });
};

// Service to update project deadline
const updateProjectDeadline = async (projectId, deadline) => {
  return await Project.findByIdAndUpdate(projectId, { deadline }, { new: true });
};

// Service to update project status
const updateProjectStatus = async (projectId, status) => {
  return await Project.findByIdAndUpdate(projectId, { status }, { new: true });
};

// Service to cancel a project
const cancelProject = async (projectId, reason) => {
  return await Project.findByIdAndUpdate(projectId, { status: 'cancelled', reason }, { new: true });
};

// Service to delete a project
const deleteProject = async (projectId) => {
  return await Project.findByIdAndDelete(projectId);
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
