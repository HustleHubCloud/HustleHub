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
const updateProjectDetail = async (projectId, project) => {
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


// Service to delete a project
const deleteProject = async (projectId, reason) => {
  return await Project.findByIdAndDelete(projectId, reason);
};

module.exports = {
  getAllProjects,
  createProject,
  getProjectById,
  updateProjectDetail,
  updateProjectBudget,
  updateProjectDeadline,
  updateProjectStatus,
  cancelProject,
  deleteProject
};
