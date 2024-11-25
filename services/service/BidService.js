const Bid = require("../model/Bid");

// Fetch all bids for a given projectId
const getAllBidsByProject = async (projectId) => {
    return await Bid.find({ projectId }); // Query all bids for the given project
};

// Create a new bid
const createBid = async (bidData) => {
    const bid = new Bid(bidData); // Create new bid instance
    return await bid.save(); // Save the bid to the database
};

// Update the status of a specific bid using bidId
const updateBidStatus = async (bidId, status) => {
    return await Bid.findOneAndUpdate({ bidId }, { status }, { new: true }); // Match by bidId
};

// Delete a specific bid using bidId
const deleteBid = async (bidId) => {
    return await Bid.findOneAndDelete({ bidId }); // Match by bidId and delete
};

module.exports = {
    getAllBidsByProject,
    createBid,
    updateBidStatus,
    deleteBid,
};
