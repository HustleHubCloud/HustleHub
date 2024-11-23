const Payment = require('../model/paymentModel.js');

console.log('Payment Model:', Payment);

const createPayment = async (data) => {
  console.log('Data is :', data);
  const payment = new Payment(data);
  console.log('Payment Model*****:', payment);
  return await payment.save();
  
};

console.log('Payment Model:', Payment);


const getAllPayments = async () => {
  return await Payment.find();
};

const getPaymentById = async (id) => {
  return await Payment.findById(id);
};

const updatePaymentStatus = async (id, data) => {
  return await Payment.findByIdAndUpdate(id, data, { new: true });
};

module.exports = {
  createPayment,
  getAllPayments,
  getPaymentById,
  updatePaymentStatus,
}
