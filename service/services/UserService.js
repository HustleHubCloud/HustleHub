const User = require("../models/user-model.js");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const FreelancerProfile = require('../models/freelancer-model.js');

const createUser = async(newUser) => {
    try {

        if (newUser.role === 'freelancer') {
            newUser.freelancerId = crypto.randomBytes(8).toString('hex'); // Generate a unique freelancer ID
        }

        const user = new User(newUser);
        // Save the new user
        const savedUser = await user.save();

        return savedUser;

    } catch (error) {
        throw error;
    }
}



const loginUser = async(email, password) => {
    // Find the user by email
    const user = await User.findOne({ email });
    // .select('+password');
    if (!user) {
        throw new Error('User not found'); // Custom error message
    }

    // // Compare passwords
    // const isMatch = await bcrypt.compare(password, user.password);
    // if (!isMatch) {
    //     throw new Error('Invalid credentials');
    // }
    // Compare plain-text passwords (not recommended for production)
    if (password !== user.password) {
        throw new Error("Invalid credentials");
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id, role: user.role },
        process.env.JWT_SECRET, { expiresIn: '1d' }
    );

    return { user, token }; // Return user info and token
};

const getAllUsers = async() => {
    const user = await User.find({});
    return user;
}

// Temporary in-memory token blacklist. Replace with a database in production.
const blacklistedTokens = new Set();

// Add token to blacklist
const blacklistToken = (token) => {
    blacklistedTokens.add(token);
};

// Check if a token is blacklisted
const isTokenBlacklisted = (token) => {
    return blacklistedTokens.has(token);
};


// Service to delete freelancer by freelancerId
const deleteFreelancerByFreelancerId = async(freelancerId) => {
    try {
        // Find and delete the user by freelancerId
        const result = await User.findOneAndDelete({ freelancerId });
        return result;
    } catch (error) {
        console.error('Error in service while deleting freelancer:', error);
        throw error; // Propagate error to the controller
    }
};


module.exports = {
    createUser,
    getAllUsers,
    loginUser,
    blacklistToken,
    isTokenBlacklisted,
    deleteFreelancerByFreelancerId
};