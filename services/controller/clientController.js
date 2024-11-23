const Service = require('../service/clientService.js');

//Create ClientProfile
const createClientProfile = async (req, res) => {
  try {
    const cp = await Service.createClientProfile(req.body);
    res.status(201).json(cp);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get All ClientProfiles
const getAllClientProfiles = async (req, res) => {
  try {
    const cps = await Service.getAllClientProfiles();
    res.status(200).json(cps);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Client by ID
const getClientProfileById = async (req, res) => {
  try {
    const cp = await Service.getClientProfileById(req.params.profileId);
    if (!cp) return res.status(404).json({ error: 'Client Profile not found' });
    res.status(200).json(cp);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update Client Profile
const updateClientProfile = async (req, res) => {
  try {
    const cp = await Service.updateClientProfile(req.params.profileId, req.body);
    if (!cp) return res.status(404).json({ error: 'Client Profile not found' });
    res.status(200).json(cp);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//  Delete ClientProfile
const deleteClientProfile = async (req, res) => {
  try {
    const cp = await Service.deleteClientProfile(req.params.profileId);
    if (!cp) return res.status(404).json({ error: 'Client Profile not found' });
    res.status(200).json("Client Profile deleted");
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  createClientProfile,
  getAllClientProfiles,
  getClientProfileById,
  updateClientProfile,
  deleteClientProfile
}
