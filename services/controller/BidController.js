const bidService = require("../service/BidService");

// Get all bids for a specific project
const getAllBidsByProject = async (req, res) => {
    try {
        const { projectId } = req.params; // Extract projectId from the route
        if (!projectId) {
            return res
                .status(400)
                .json({ error: "Invalid Request", message: "Project ID is required." });
        }

        const bids = await bidService.getAllBidsByProject(projectId);

        if (!bids || bids.length === 0) {
            return res
                .status(404)
                .json({ error: "Project not found", message: "No bids found for the specified project ID." });
        }

        res.status(200).json(bids);
    } catch (err) {
        console.error("Error fetching bids:", err.message);
        res.status(500).json({ error: "Server error", message: "An error occurred while fetching bids." });
    }
};

// Create a new bid for a project
const createBid = async (req, res) => {
    try {
        const { projectId } = req.params; // Extract projectId from the route
        const bidData = { ...req.body, projectId }; // Attach projectId to bid data
        const newBid = await bidService.createBid(bidData);
        res.status(201).json(newBid);
    } catch (err) {
        console.error("Error creating bid:", err.message); // Debug log
        res.status(400).json({ error: "Invalid data", message: err.message });
    }
};

// Update the status of a specific bid
const updateBidStatus = async (req, res) => {
    try {
        const { bidId } = req.params; // Extract bidId from URL
        const { status } = req.body; // Extract status from request body

        if (!["accepted", "rejected"].includes(status)) {
            return res
                .status(400)
                .json({ error: "Invalid status", message: "Status must be 'accepted' or 'rejected'." });
        }

        const updatedBid = await bidService.updateBidStatus(bidId, status); // Update status
        if (!updatedBid) {
            return res
                .status(404)
                .json({ error: "Bid not found", message: "The specified bid ID does not exist." });
        }

        res.status(200).json(updatedBid); // Return updated bid
    } catch (err) {
        console.error("Error updating bid status:", err.message); // Debug log
        res.status(500).json({ error: "Server error", message: err.message });
    }
};

// Delete a specific bid
const deleteBid = async (req, res) => {
    try {
        const { bidId } = req.params; // Extract bidId from URL
        const deletedBid = await bidService.deleteBid(bidId); // Delete bid
        if (!deletedBid) {
            return res
                .status(404)
                .json({ error: "Bid not found", message: "The specified bid ID does not exist." });
        }
        // Return success message with 200 status code
        res.status(200).json({ message: `Bid with ID ${bidId} has been successfully deleted.` });
    } catch (err) {
        console.error("Error deleting bid:", err.message); // Debug log
        res.status(500).json({ error: "Server error", message: err.message });
    }
};

module.exports = {
    getAllBidsByProject,
    createBid,
    updateBidStatus,
    deleteBid,
};
