const express = require("express");
const router = express.Router();
const BidController = require("../controller/BidController");

// Update the status of a bid
router.put("/bids/:bidId/status", BidController.updateBidStatus);

// Get all bids for a specific project
router.get("/projects/:projectId/bids", BidController.getBidsForProject);

// Create a new bid
router.post("/projects/:projectId/bids", BidController.createBid);

module.exports = router;
