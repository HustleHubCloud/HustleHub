const Contract = require('../model/Contract');

exports.createContract = async (data) => {
    return await Contract.create(data);
};

exports.getAllContracts = async () => {
    return await Contract.find();
};

exports.getContractById = async (contractId) => {
    return await Contract.findById(contractId);
};

exports.updateContractStatus = async (contractId, status) => {
    return await Contract.findByIdAndUpdate(contractId, { status }, { new: true });
};

exports.deleteContract = async (contractId) => {
    return await Contract.findByIdAndDelete(contractId);
};
