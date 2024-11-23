const express = require('express');
const UserController = require('../controllers/user-controller.js');
const
    authenticateToken = require("../middlewares/authMiddleware.js");
const
    adminCheck = require("../middlewares/adminMiddleware.js");
const freelancerCheck = require("../middlewares/freelancerMIddleware.js");
const
    auth = require('../middlewares/auth.js'); // Ensure the user is authenticated

console.log({ UserController, authenticateToken, adminCheck, auth });

const router = express.Router();
router.post('/user/signup', UserController.createUser);
router.get('/users', authenticateToken, adminCheck, UserController.getAllUsers);
// router.get('/users', UserController.getAllUsers);
router.post('/user/login', UserController.loginUser);
router.post('/user/logout', auth, UserController.logout);


//router.get('/users', dummyMiddleware, UserController.getAllUsers);
router.delete('/freelancers/:freelancerId', authenticateToken, freelancerCheck, UserController.deleteFreelancer);
module.exports = router;