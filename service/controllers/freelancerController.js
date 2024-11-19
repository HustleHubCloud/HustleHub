const profileService = require('../services/freelancerService.js');

const { v4: uuidv4 } = require('uuid');
// Create a new profile
const createProfile = async(req, res) => {
    try {
        const { freelancerId } = req.params;
        const data = req.body;

        // 1. Validate the freelancer ID format (optional, depending on ID type)
        // if (!freelancerId || !freelancerId.match(/^[a-fA-F0-9]{24}$/)) { // Example for MongoDB ObjectId
        //     return res.status(400).json({ success: false, message: 'Invalid freelancer ID format.' });
        // }
        console.log("Freelancer ID from request:", freelancerId); // Debug log

        // Check if the freelancer exists ->Include
        // const freelancer = await profileService.findFreelancerById(freelancerId);
        // console.log("Freelancer found:", freelancer); // Debug log
        // if (!freelancer) {
        //     return res.status(404).json({ success: false, message: 'Freelancer not found.' });
        // }


        // Dynamically generate a profileId
        const profileId = uuidv4();
        console.log('Generated Profile ID:', profileId);

        // Create the profile with the generated profileId
        const profile = await profileService.createProfile({
            freelancerId,
            profileId, // Ensure profileId is explicitly passed
            ...data
        });
        res.status(201).json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating profile', error });
    }
};


// Get all profiles for a freelancer
const getProfiles = async(req, res) => {
    try {
        const { freelancerId } = req.params;
        // const freelancer = await profileService.findFreelancerById(freelancerId); -> Include
        // console.log("Freelancer found:", freelancer); // Debug log
        // if (!freelancer) {
        //     return res.status(404).json({ success: false, message: 'Freelancer not found.' });
        // }
        const profiles = await profileService.getProfilesByFreelancerId(freelancerId);
        res.status(200).json(profiles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a profile by profileId
const getProfile = async(req, res) => {
    try {
        const { profileId } = req.params;
        // const freelancer = await profileService.findFreelancerById(freelancerId);->Include
        // console.log("Freelancer found:", freelancer); // Debug log
        // if (!freelancer) {
        //     return res.status(404).json({ message: 'freelancer not found' });
        // }
        const profile = await profileService.getProfileByProfileId(profileId);
        if (!profile) {
            return res.status(404).json({ message: 'Profile not found' });
        }
        res.status(200).json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateProfile = async(req, res) => {
    try {
        const { freelancerId, profileId } = req.params;
        const updates = req.body;

        // Define allowed fields for update
        const allowedFields = [
            'description',
            'skills',
            'categories',
            'pricing',
            'noOfDaysToComplete',
            'previousCompanies',
            'portfolio',
        ];

        // Filter updates to include only allowed fields
        const filteredUpdates = {};
        Object.keys(updates).forEach((key) => {
            if (allowedFields.includes(key)) {
                filteredUpdates[key] = updates[key];
            }
        });


        if (Object.keys(filteredUpdates).length === 0) {
            return res.status(400).json({ message: 'No valid fields provided for update' });
        }

        // Perform the update
        const profile = await profileService.findOneAndUpdate({ freelancerId, profileId }, // Match specific profile
            filteredUpdates, // Only update allowed fields
            { new: true, runValidators: true } // Return updated doc & validate changes
        );

        if (!profile) {
            return res.status(404).json({ message: 'Profile not found' });
        }

        res.status(200).json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating profile', error });
    }
};


// Delete a profile by profileId
const deleteProfile = async(req, res) => {
    try {
        const { freelancerId, profileId } = req.params;
        const profile = await profileService.deleteProfileByProfileId(freelancerId, profileId);
        if (!profile) {
            return res.status(404).json({ message: 'Profile not found' });
        }
        res.status(200).json({ message: 'Profile deleted successfully', profile });
    } catch (error) {
        console.error('Error deleting profile:', error);
        res.status(500).json({ message: 'Error deleting profile', error: error.message });
    }
};

const getAllFreelancers = async(req, res) => {
    try {
        const freelancers = await profileService.find().select('-_id freelancerId profileId description skills');

        if (!freelancers.length) {
            return res.status(404).json({ message: 'No freelancers found.' });
        }

        return res.status(200).json(freelancers);
    } catch (error) {
        return res.status(500).json({ message: 'Server error while retrieving freelancers.' });
    }
};



module.exports = {
    createProfile,
    getProfiles,
    getProfile,
    getAllFreelancers,
    updateProfile,
    deleteProfile,
};