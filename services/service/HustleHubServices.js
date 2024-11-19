const Payment = require('../model/HustleHubModels.js');
const Review = require('../model/HustleHubModels.js')
// const ClientProfile = require('../model/Models.js')

console.log('Payment Model:', Payment);

const createPayment = async (data) => {
  const payment = new Payment(data);
  console.log('Payment Model*****:', payment);
  return await payment.save();
};

console.log('Payment Model:', Payment);


const getAllPayments = async () => {
  return await Payment.find();
};

const getPaymentById = async (id) => {
  return await Payment.findById(id);
};

const updatePaymentStatus = async (id, data) => {
  return await Payment.findByIdAndUpdate(id, data, { new: true });
};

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

// const createClientProfile = async (clientProfileData) => {
//   const cp = new ClientProfile(clientProfileData);
//   return await cp.save();
// };

// const getAllClientProfiles = async () => {
//   return await ClientProfile.find();
// };

// const getClientProfileById = async (id) => {
//   return await ClientProfile.findById(id);
// };

// const updateClientProfile = async (id, data) => {
//   return await ClientProfile.findByIdAndUpdate(id, data, { new: true });
// };

// const deleteClientProfile = async (id) => {
//   return await ClientProfile.findByIdAndDelete(id);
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
