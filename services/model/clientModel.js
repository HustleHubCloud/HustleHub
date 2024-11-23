//Defining a Schema
const mongoose = require('mongoose');

// Client Profile Schema
  const ClientProfileSchema = new mongoose.Schema({
    clientId: {
      type: String,
      required: true
    },
    about: {
      type: String,
      required: true,
      trim: true
    },
    location: {
      type: String,
      required: true,
      trim: true
    },
    company: {
      type: String,
      trim: true
    },
    projectsPosted: {
      type: Number,
      default: 0,
      min: 0
    },
    projectsCompleted: {
      type: Number,
      default: 0,
      min: 0
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    paymentVerified: {
      type: Boolean,
      default: false
    },
    preferredCategories: [{
      type: String,
      trim: true
    }],
    averageProjectBudget: {
      type: Number,
      min: 0,
      default: 0
    }
  }); 
  {
    timestamps: true
  }

module.exports = mongoose.model('ClientProfile', ClientProfileSchema);