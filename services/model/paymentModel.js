/* This file defines three Mongoose schemas for a payment system, reviews, and client profiles, 
and creates corresponding models for each schema to interact with MongoDB. */

//Defining a Schema
const mongoose = require('mongoose');

//Defining of data
// Payment Schema
const PaymentSchema = new mongoose.Schema({
  // paymentId: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   index: true,
  //   required: true,
  //   auto: true,
  // },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed'], required: true },
  paidAt: { type: Date }
});
  // {
  //   timestamps: true  // Automatically adds createdAt and updatedAt fields
  // }
  
 
// Create indexes for better query performance
//PaymentSchema.index({ paymentId: 1, contractId: 1 });
// ReviewSchema.index({ reviewId: 1, freelancerId: 1, clientId: 1 });
// ClientProfileSchema.index({ profileId: 1, clientId: 1 });

//Create a Model
// const Payment = mongoose.model('Payment', PaymentSchema);
// const Review = mongoose.model('Review', ReviewSchema);
//const ClientProfile = mongoose.model('ClientProfile', ClientProfileSchema);

//Export the Model. Every Model created here will create a collection in MongoDB server
module.exports = mongoose.model('Payment', PaymentSchema);
// module.exports = mongoose.model('Review', ReviewSchema);
// module.exports = mongoose.model('ClientProfile', ClientProfileSchema);

// module.exports = {Payment};

