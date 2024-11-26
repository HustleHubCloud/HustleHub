const express = require("express");
const bidController = require("../controller/BidController");

const router = express.Router();

// Define routes for the Bid API
router.get("/projects/:projectId", bidController.getAllBidsByProject); // Get all bids for a project
router.post("/projects/:projectId", bidController.createBid); // Create a new bid for a project
router.put("/:bidId/status", bidController.updateBidStatus); // Update bid status
router.delete("/:bidId", bidController.deleteBid); // Delete a bid

module.exports = router;
