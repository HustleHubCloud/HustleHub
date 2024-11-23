const ClientProfile = require('../model/clientModel.js')

const createClientProfile = async (clientProfileData) => {
  const cp = new ClientProfile(clientProfileData);
  return await cp.save();
};

const getAllClientProfiles = async () => {
  return await ClientProfile.find();
};

const getClientProfileById = async (id) => {
  return await ClientProfile.findById(id);
};

const updateClientProfile = async (id, data) => {
  return await ClientProfile.findByIdAndUpdate(id, data, { new: true });
};

const deleteClientProfile = async (id) => {
  return await ClientProfile.findByIdAndDelete(id);
};

module.exports = { 
    createClientProfile,
    getAllClientProfiles,
    getClientProfileById,
    updateClientProfile,
    deleteClientProfile
  }
  