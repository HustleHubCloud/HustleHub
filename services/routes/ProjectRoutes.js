const express = require("express");
const projectController = require('../controller/ProjectController.js');
const router = express.Router();

router.get('/projects', projectController.getAllProjects);
router.post('/projects', projectController.createProject);
router.get('/projects/:projectId', projectController.getProjectById);
router.put('/projects/:projectId', projectController.updateProjectBasicDetail);
router.put('/projects/:projectId/budget', projectController.updateProjectBudget);
router.put('/projects/:projectId/deadline', projectController.updateProjectDeadline);
router.put('/projects/:projectId/status', projectController.updateProjectStatus);
router.put('/projects/:projectId/cancel', projectController.cancelProject);
router.delete('/projects/:projectId', projectController.deleteProject);

module.exports = router;
