const Bid = require("../model/Bid");

// Update the status of a specific bid
exports.updateBidStatus = async (req, res) => {
    try {
        const { bidId } = req.params;
        const { status } = req.body;

        // Validate status
        if (!status || !["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                error: "Invalid status",
                message: "Status must be either 'accepted' or 'rejected'."
            });
        }

        // Update bid in database
        const updatedBid = await Bid.findByIdAndUpdate(
            bidId,
            { status },
            { new: true } // Return the updated document
        );

        if (!updatedBid) {
            return res.status(404).json({
                error: "Bid not found",
                message: `No bid found with ID: ${bidId}`
            });
        }

        res.status(200).json(updatedBid);
    } catch (error) {
        res.status(500).json({
            error: "Server error",
            message: error.message
        });
    }
};

// Get all bids for a specific project
exports.getBidsForProject = async (req, res) => {
    try {
        const { projectId } = req.params;

        const bids = await Bid.find({ projectId });

        if (!bids || bids.length === 0) {
            return res.status(404).json({
                error: "No bids found",
                message: `No bids found for project ID: ${projectId}`
            });
        }

        res.status(200).json(bids);
    } catch (error) {
        res.status(500).json({
            error: "Server error",
            message: error.message
        });
    }
};

// Create a new bid
exports.createBid = async (req, res) => {
    try {
        const { freelancerId, projectId, bidAmount, deliveryTime } = req.body;

        if (!freelancerId || !projectId || !bidAmount || !deliveryTime) {
            return res.status(400).json({
                error: "Invalid data",
                message: "All fields are required."
            });
        }

        const newBid = new Bid({
            freelancerId,
            projectId,
            bidAmount,
            deliveryTime
        });

        const savedBid = await newBid.save();
        res.status(201).json(savedBid);
    } catch (error) {
        res.status(500).json({
            error: "Server error",
            message: error.message
        });
    }
};
