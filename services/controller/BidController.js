const bidService = require("../service/BidService");

// Get all bids for a specific project
const getAllBidsByProject = async (req, res) => {
    try {
        const { projectId } = req.params;
        if (!projectId) {
            return res.status(400).json({ error: "Invalid Request", message: "Project ID is required." });
        }

        const bids = await bidService.getAllBidsByProject(projectId);
        if (!bids || bids.length === 0) {
            return res.status(404).json({ error: "No Bids Found", message: "No bids found for this project." });
        }

        res.status(200).json(bids);
    } catch (err) {
        console.error("Error fetching bids:", err.message);
        res.status(500).json({ error: "Server Error", message: "An error occurred while fetching bids." });
    }
};

// Create a new bid for a project
const createBid = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { freelancerId, bidAmount, deliveryTime } = req.body;

        if (!projectId || !freelancerId || !bidAmount || !deliveryTime) {
            return res.status(400).json({
                error: "Invalid Request",
                message: "Project ID, Freelancer ID, Bid Amount, and Delivery Time are required.",
            });
        }

        // Check if a bid already exists for this freelancer and project
        const existingBid = await bidService.getBidByFreelancerAndProject(freelancerId, projectId);
        if (existingBid) {
            return res.status(400).json({
                error: "Bid Already Exists",
                message: "You have already submitted a bid for this project.",
            });
        }

        const newBid = await bidService.createBid({ projectId, freelancerId, bidAmount, deliveryTime });
        res.status(201).json(newBid);
    } catch (err) {
        console.error("Error creating bid:", err.message);
        res.status(500).json({ error: "Server Error", message: "An error occurred while creating the bid." });
    }
};

// Get a bid for a freelancer and project
const getBidByFreelancerAndProject = async (req, res) => {
    try {
        const { freelancerId, projectId } = req.params;

        const bid = await bidService.getBidByFreelancerAndProject(freelancerId, projectId);
        if (!bid) {
            return res.status(404).json({ error: "Bid Not Found", message: "No bid found for this project." });
        }

        res.status(200).json(bid);
    } catch (err) {
        console.error("Error fetching bid:", err.message);
        res.status(500).json({ error: "Server Error", message: "An error occurred while fetching the bid." });
    }
};

// Update the status of a specific bid
const updateBidStatus = async (req, res) => {
    try {
        const { bidId } = req.params;
        const { status } = req.body;

        if (!["accepted", "rejected", "pending"].includes(status)) {
            return res.status(400).json({
                error: "Invalid Status",
                message: "Status must be 'accepted', 'rejected', or 'pending'.",
            });
        }

        const updatedBid = await bidService.updateBidStatus(bidId, status);
        if (!updatedBid) {
            return res.status(404).json({ error: "Bid Not Found", message: "The specified bid ID does not exist." });
        }

        res.status(200).json(updatedBid);
    } catch (err) {
        console.error("Error updating bid status:", err.message);
        res.status(500).json({ error: "Server Error", message: "An error occurred while updating the bid status." });
    }
};

// Delete a specific bid
const deleteBid = async (req, res) => {
    try {
        const { bidId } = req.params;

        const deletedBid = await bidService.deleteBid(bidId);
        if (!deletedBid) {
            return res.status(404).json({ error: "Bid Not Found", message: "The specified bid ID does not exist." });
        }

        res.status(200).json({ message: `Bid with ID ${bidId} has been successfully deleted.` });
    } catch (err) {
        console.error("Error deleting bid:", err.message);
        res.status(500).json({ error: "Server Error", message: "An error occurred while deleting the bid." });
    }
};

module.exports = {
    getAllBidsByProject,
    createBid,
    getBidByFreelancerAndProject,
    updateBidStatus,
    deleteBid,
};
