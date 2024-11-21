// PaymentController.js
const Service = require('../service/HustleHubServices.js');

// Create Payment
const createPayment = async (req, res) => {
  try {
    const payment = await Service.createPayment(req.body);
    res.status(201).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get All Payments
const getAllPayments = async (req, res) => {
  try {
    const payments = await Service.getAllPayments();
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Payment by ID
const getPaymentById = async (req, res) => {
  try {
    const payment = await Service.getPaymentById(req.params.paymentId);
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.status(200).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update Payment Status
const updatePaymentStatus = async (req, res) => {
  try {
    const payment = await Service.updatePaymentStatus(req.params.paymentId, req.body);
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.status(200).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Create Review
const createReview = async (req, res) => {
  try {
    const review = await Service.createReview(req.body);
    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get All Reviews
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Service.getAllReviews();
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Review Id
const getReviewById = async (req, res) => {
  try {
    const review = await Service.getReviewById(req.params.reviewId);
    if (!review) return res.status(404).json({ error: 'Review not found' });
    res.status(200).json(review);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update Review
const updateReview = async (req, res) => {
  try {
    const review = await Service.updatePaymentStatus(req.params.reviewId, req.body);
    if (!review) return res.status(404).json({ error: 'Review not found' });
    res.status(200).json(review);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete Review
const deleteReview = async (req, res) => {
  try {
    const review = await Service.deleteReview(req.params.reviewId);
    if (!review) return res.status(404).json({ error: 'Review not found' });
    res.status(200).json("Review deleted");
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Create ClientProfile
// const createClientProfile = async (req, res) => {
//   try {
//     const cp = await Service.createClientProfile(req.body);
//     res.status(201).json(cp);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

// // Get All ClientProfiles
// const getAllClientProfiles = async (req, res) => {
//   try {
//     const cps = await Service.getAllClientProfiles();
//     res.status(200).json(cps);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // Get Client by ID
// const getClientProfileById = async (req, res) => {
//   try {
//     const cp = await Service.getClientProfileById(req.params.profileId);
//     if (!cp) return res.status(404).json({ error: 'Client Profile not found' });
//     res.status(200).json(cp);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

// // Update Client Profile
// const updateClientProfile = async (req, res) => {
//   try {
//     const cp = await Service.updateClientProfile(req.params.profileId, req.body);
//     if (!cp) return res.status(404).json({ error: 'Client Profile not found' });
//     res.status(200).json(cp);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

// //  Delete ClientProfile
// const deleteClientProfile = async (req, res) => {
//   try {
//     const cp = await Service.deleteClientProfile(req.params.profileId);
//     if (!cp) return res.status(404).json({ error: 'Client Profile not found' });
//     res.status(200).json("Client Profile deleted");
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

module.exports = {
  createPayment,
  getAllPayments,
  getPaymentById,
  updatePaymentStatus,
  createReview,
  getAllReviews,
  getReviewById,
  updateReview,
  deleteReview
  // createClientProfile,
  // getAllClientProfiles,
  // getClientProfileById,
  // updateClientProfile,
  // deleteClientProfile
}
