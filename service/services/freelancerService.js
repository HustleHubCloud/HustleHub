const FreelancerProfile = require('../models/freelancer-model.js');
const User = require('../services/UserService.js');

// Create a new freelancer profile
const createProfile = async(data) => {
    const profile = new FreelancerProfile(data);
    return await profile.save();
};

// Get profiles by freelancerId
const getProfilesByFreelancerId = async(freelancerId) => {
    return await FreelancerProfile.find({ freelancerId });
};

// Get a single profile by profileId
const getProfileByProfileId = async(profileId) => {
    return await FreelancerProfile.findOne({ profileId });
};

// Update a profile by profileId
const updateProfileByProfileId = async(profileId, updateData) => {
    return await FreelancerProfile.findOneAndUpdate({ profileId },
        updateData, { new: true, runValidators: true }
    );
};

const findOneAndUpdate = async(query, updates, options) => {
    try {
        return await FreelancerProfile.findOneAndUpdate(query, updates, options);
    } catch (error) {
        throw error; // Pass the error to the calling function
    }
};

// Delete a profile by profileId
const deleteProfileByProfileId = async(freelancerId, profileId) => {
    return await FreelancerProfile.findOneAndDelete({ freelancerId, profileId });
};

const findFreelancerById = async(freelancerId) => {
    const freelancer = await FreelancerProfile.findOne({ freelancerId });
    console.log("Result of findOne:", freelancer); // Debug log
    return freelancer;
};


module.exports = {
    createProfile,
    getProfilesByFreelancerId,
    getProfileByProfileId,
    updateProfileByProfileId,
    deleteProfileByProfileId,
    findOneAndUpdate,
    findFreelancerById
};