const Review = require('../model/reviewModel.js')

const createReview = async (reviewData) => {
    const review = new Review(reviewData);
    return await review.save();
  };
  
  const getAllReviews = async () => {
    return await Review.find();
  };
  
  const getReviewById = async (id) => {
    return await Review.findById(id);
  };
  
  const updateReview = async (id, data) => {
    return await Review.findByIdAndUpdate(id, data, { new: true });
  };
  
  const deleteReview = async (id) => {
    return await Review.findByIdAndDelete(id);
  };

module.exports = {
  createReview,
  getAllReviews,
  getReviewById,
  updateReview,
  deleteReview
}