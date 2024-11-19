const express = require('express');
const router = express.Router();
const contractController = require('../controller/contractController');

// Routes for contracts
router.post('/contracts', contractController.createContract);
router.get('/contracts', contractController.getAllContracts);
router.get('/contracts/:contractId', contractController.getContractById);
router.put('/contracts/:contractId', contractController.updateContractStatus);
router.delete('/contracts/:contractId', contractController.deleteContract);

module.exports = router;
