// Review Schema
//Defining a Schema
const moment = require('moment');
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
      trim: true 
    },
    freelancerId: {
      type: String,
      required: true,
    },
    clientId: {
      type: String,
      required: true,
    },
    postedAt: {
      type: String, 
      default:moment(new Date()).format("MM-DD-YYYY,hh:mm A")
    }
   } ); 

   module.exports = mongoose.model('Review', ReviewSchema);