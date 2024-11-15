const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    default: () => new mongoose.Types.ObjectId(),  // Automatically generate ObjectId for projectId
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: Number, required: true },
  daysToComplete: {type: Number, required: true},
  status: {
    type: String,
    enum: ['open', 'hiring', 'in-progress', 'completed', 'cancelled'],
    default: 'open'
  },
  postedAt: {type: Date, required: true},
  deadline: { type: Date, required: true },
  clientId: { type: mongoose.Schema.Types.ObjectId, required: false },
  tags: {type: Array, required: true},
  category: {type: String, required: true},
  currentBidCount: {type: Number, required: false},
  minimumBid: {type: Number, required: false},
  averageBid: {type: Number, required: false}
});


module.exports = mongoose.model('Project', projectSchema);

