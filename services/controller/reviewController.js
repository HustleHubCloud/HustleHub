const Service = require('../service/reviewService.js');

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
      const review = await Service.updateReview(req.params.reviewId, req.body);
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

module.exports = {
  createReview,
  getAllReviews,
  getReviewById,
  updateReview,
  deleteReview
}