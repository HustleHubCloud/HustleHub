const Contract = require('../model/Contract');

// Create a new contract
exports.createContract = async (req, res) => {
    try {
        const contract = new Contract(req.body);
        const savedContract = await contract.save();
        res.status(201).json(savedContract);
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: "Invalid data", message: error.message });
    }
};

// Retrieve all contracts
exports.getAllContracts = async (req, res) => {
    try {
        const contracts = await Contract.find();
        res.status(200).json(contracts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error", message: error.message });
    }
};

// Retrieve specific contract
exports.getContractById = async (req, res) => {
    try {
        const contract = await Contract.findById(req.params.contractId);
        if (!contract) {
            return res.status(404).json({ error: "Contract not found", message: "The specified contract ID does not exist." });
        }
        res.status(200).json(contract);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error", message: error.message });
    }
};

// Update contract status
exports.updateContractStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const contract = await Contract.findByIdAndUpdate(
            req.params.contractId,
            { status },
            { new: true }
        );
        if (!contract) {
            return res.status(404).json({ error: "Contract not found", message: "The specified contract ID does not exist." });
        }
        res.status(200).json(contract);
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: "Invalid data", message: error.message });
    }
};

// Delete a contract
exports.deleteContract = async (req, res) => {
    try {
        const contract = await Contract.findByIdAndDelete(req.params.contractId);
        if (!contract) {
            return res.status(404).json({ error: "Contract not found", message: "The specified contract ID does not exist." });
        }
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error", message: error.message });
    }
};
