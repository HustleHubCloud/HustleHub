/* This file defines three Mongoose schemas for a payment system, reviews, and client profiles, 
and creates corresponding models for each schema to interact with MongoDB. */

//Defining a Schema
const mongoose = require('mongoose');

//Defining of data
// Payment Schema
const PaymentSchema = new mongoose.Schema({
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed'], required: true },
  paidAt: { type: Date },
});
  // {
  //   timestamps: true  // Automatically adds createdAt and updatedAt fields
  // }

  
  // Review Schema
//   const ReviewSchema = new mongoose.Schema({
//     rating: {
//       type: Number,
//       required: true,
//       min: 1,
//       max: 5
//     },
//     comments: {
//       type: String,
//       trim: true //Whitespace will be trimmed from the beginning and end
//     },
//     freelancerId: {
//       type: String,
//       required: true,
// //      ref: 'Freelancer' // Reference to Freelancer model
//     },
//     clientId: {
//       type: String,
//       required: true,
// //      ref: 'Client' // Reference to Client model
//     },
//     postedAt: {
//       type: Date,
//       default: Date.now
//     }
//    } ); 
   //{
  //   timestamps: true
  // }
 
  
  // Client Profile Schema
  // const ClientProfileSchema = new mongoose.Schema({
  //   clientId: {
  //     type: String,
  //     required: true
  //   },
  //   about: {
  //     type: String,
  //     required: true,
  //     trim: true
  //   },
  //   location: {
  //     type: String,
  //     required: true,
  //     trim: true
  //   },
  //   company: {
  //     type: String,
  //     trim: true
  //   },
  //   projectsPosted: {
  //     type: Number,
  //     default: 0,
  //     min: 0
  //   },
  //   projectsCompleted: {
  //     type: Number,
  //     default: 0,
  //     min: 0
  //   },
  //   averageRating: {
  //     type: Number,
  //     default: 0,
  //     min: 0,
  //     max: 5
  //   },
  //   paymentVerified: {
  //     type: Boolean,
  //     default: false
  //   },
  //   preferredCategories: [{
  //     type: String,
  //     trim: true
  //   }],
  //   averageProjectBudget: {
  //     type: Number,
  //     min: 0,
  //     default: 0
  //   }
  // }); 
  // {
  //   timestamps: true
  // }

 
// Create indexes for better query performance
// PaymentSchema.index({ paymentId: 1, contractId: 1 });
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

