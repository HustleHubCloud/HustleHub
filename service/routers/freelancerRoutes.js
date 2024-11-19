const express = require('express');
const router = express.Router();
const freelancerController = require('../controllers/freelancerController.js');
const { sanitizeInput } = require('../middlewares/sanitizeInputMiddleware.js');
const authenticateToken = require("../middlewares/authMiddleware.js");
const freelancerCheck = require("../middlewares/freelancerMIddleware.js");
const adminCheck = require("../middlewares/adminMiddleware.js");

//Route for creating new profile for frelancer
router.post('/freelancers/:freelancerId/profile', authenticateToken, freelancerCheck, freelancerController.createProfile);

// Route for updating freelancer profile by id
router.put('/freelancers/:freelancerId/profile/:profileId', sanitizeInput, freelancerController.updateProfile);

// Route for getting all freelancer profile
router.get('/freelancers/:freelancerId/profile', freelancerController.getProfiles);

// Route for getting single freelancer profile by profile id
router.get('/freelancers/:freelancerId/profile/:profileId', freelancerController.getProfile);

// Route for deleting freelancer profile by profile id
router.delete('/freelancers/:freelancerId/profile/:profileId', freelancerController.deleteProfile);

// Route for listing all freelancer profiles***** pending
// router.get('/freelancers', freelancerController.getFreelancers);

module.exports = router;