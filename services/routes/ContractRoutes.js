const express = require("express");
const contractController = require("../controller/ContractController");

const router = express.Router();

router.post("/", contractController.createContract); // Create a new contract
router.get("/", contractController.getAllContracts); // Get all contracts
router.get("/:contractId", contractController.getContractById); // Get contract by ID
router.put("/:contractId", contractController.updateContractStatus); // Update contract status
router.delete("/:contractId", contractController.deleteContract); // Delete contract

module.exports = router;
