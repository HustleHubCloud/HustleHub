const mongoose = require("mongoose");

const bidSchema = new mongoose.Schema({
    freelancerId: { type: String, required: true },
    projectId: { type: String, required: true },
    bidAmount: { type: Number, required: true },
    deliveryTime: { type: Number, required: true },
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected"],
        default: "pending"
    }
});

module.exports = mongoose.model("Bid", bidSchema);
