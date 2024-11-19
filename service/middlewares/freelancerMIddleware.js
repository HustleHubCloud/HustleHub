const freelancerCheck = (req, res, next) => {
    console.log('In adminCheck middleware');
    //if (req.user.role !== 'freelancer' || req.user.role !== 'admin') {
    if (req.user.role !== 'freelancer') {
        return res.status(403).json({ success: false, message: 'Access Denied' });
    }
    next(); // If the user is an admin, pass control to the next handler
};

module.exports = freelancerCheck;