// PaymentController.js
const Service = require('../service/paymentService.js');

// Create Payment
const createPayment = async (req, res) => {
  try {
    const payment = await Service.createPayment(req.body);
    res.status(201).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get All Payments
const getAllPayments = async (req, res) => {
  try {
    const payments = await Service.getAllPayments();
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Payment by ID
const getPaymentById = async (req, res) => {
  try {
 //   const payment = await Service.getPaymentById(req.params.paymentId);
    const payment = await Service.getPaymentById(req.params._id);

    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.status(200).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update Payment Status
const updatePaymentStatus = async (req, res) => {
  try {
//    const payment = await Service.updatePaymentStatus(req.params.paymentId, req.body);
    const payment = await Service.updatePaymentStatus(req.params._id, req.body);

    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.status(200).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


module.exports = {
  createPayment,
  getAllPayments,
  getPaymentById,
  updatePaymentStatus,
}
