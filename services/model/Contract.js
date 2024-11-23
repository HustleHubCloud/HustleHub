const mongoose = require('mongoose');

const ContractSchema = new mongoose.Schema({
    projectId: { type: String, required: true },
    clientId: { type: String, required: true },
    freelancerId: { type: String, required: true },
    terms: { type: String, required: true },
    status: { type: String, enum: ['pending', 'completed', 'canceled'], required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Contract', ContractSchema);
