const express = require("express");
const projectController = require('../controller/ProjectController.js');
const router = express.Router();

router.get('/projects', projectController.getAllProjects);
router.post('/projects', projectController.createProject);
router.get('/projects/:projectId', projectController.getProjectById);
router.put('/projects/:projectId', projectController.updateProjectBasicDetail);
router.delete('/projects/:projectId', projectController.deleteProject);

module.exports = router;
