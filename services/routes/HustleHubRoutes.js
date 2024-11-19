const express = require('express');
const router = express.Router();

// Importing controllers
const Controller = require('../controller/HustleHubControllers.js');
// const reviewController = require('../controller/ProjectController.js');
// const clientProfileController = require('../controller/ProjectController.js');

// Routes for Payment
router.post('/payments', Controller.createPayment);
router.get('/payments', Controller.getAllPayments);
router.get('/payments/:paymentId', Controller.getPaymentById);
router.put('/payments/:paymentId', Controller.updatePaymentStatus);

//Routes for Review
router.post('/reviews', Controller.createReview);
router.get('/reviews', Controller.getAllReviews);
router.get('/reviews/:reviewId', Controller.getReviewById);
router.put('/reviews/:reviewId', Controller.updateReview);
router.delete('/reviews/:reviewId', Controller.deleteReview);

// Routes for Client Profile
// router.post(' /client-profiles', Controller.createClientProfile);
// router.get('/client-profiles', Controller.getAllClientProfiles);
// router.get('/client-profiles/:profileId', Controller.getClientProfileById);
// router.put('/client-profiles/:profileId', Controller.updateClientProfile);
// router.delete('/client-profiles/:profileId', Controller.deleteClientProfile);

module.exports = router;
