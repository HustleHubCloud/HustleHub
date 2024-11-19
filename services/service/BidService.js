const Bid = require('../model/Bid');

exports.getAllBidsForProject = async (projectId) => {
    return await Bid.find({ projectId });
};

exports.createBid = async (projectId, data) => {
    return await Bid.create({ ...data, projectId });
};

exports.updateBidStatus = async (bidId, status) => {
    return await Bid.findByIdAndUpdate(bidId, { status }, { new: true });
};

exports.deleteBid = async (bidId) => {
    return await Bid.findByIdAndDelete(bidId);
};
