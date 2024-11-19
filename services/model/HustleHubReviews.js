// Review Schema
//Defining a Schema
const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comments: {
      type: String,
      trim: true //Whitespace will be trimmed from the beginning and end
    },
    freelancerId: {
      type: String,
      required: true,
//      ref: 'Freelancer' // Reference to Freelancer model
    },
    clientId: {
      type: String,
      required: true,
//      ref: 'Client' // Reference to Client model
    },
    postedAt: {
      type: Date,
      default: Date.now
    }
   } ); 

   module.exports = mongoose.model('Review', ReviewSchema);