const Bid = require("../model/Bid");

// Fetch all bids for a given projectId
const getAllBidsByProject = async (projectId) => {
    return await Bid.find({ projectId });
};

// Create a new bid
const createBid = async (bidData) => {
    const bid = new Bid(bidData);
    return await bid.save();
};

// Fetch a bid for a specific freelancer and project
const getBidByFreelancerAndProject = async (freelancerId, projectId) => {
    return await Bid.findOne({ freelancerId, projectId });
};

// Update the status of a specific bid using bidId
const updateBidStatus = async (bidId, status) => {
    return await Bid.findOneAndUpdate({ bidId }, { status }, { new: true });
};

// Delete a specific bid using bidId
const deleteBid = async (bidId) => {
    return await Bid.findOneAndDelete({ bidId });
};

module.exports = {
    getAllBidsByProject,
    createBid,
    getBidByFreelancerAndProject,
    updateBidStatus,
    deleteBid,
};
