const express = require("express");
const mongoose = require('mongoose');

// const dotenv = require('dotenv');
const userRoutes = require('./service/routers/UserRoutes.js')
const bodyParser = require('body-parser');
const cors = require('cors');
const freelancerRoutes = require('./service/routers/freelancerRoutes.js');
const projectRouter = require('./services/routes/ProjectRoutes.js');
const ContractRoutes = require('./services/routes/ContractRoutes');
const BidRoutes = require('./services/routes/BidRoutes');
const clientRoutes = require('./services/routes/clientRoutes.js');
const paymentRoutes = require('./services/routes/paymentRoutes.js');
const reviewRoutes = require('./services/routes/reviewRoutes.js');



// Route imports
const contractRoutes = require("./services/routes/ContractRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_CONNECTION, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => {
        console.log('MongoDB connected')
    }).catch(err => {
        console.log(err)
    })

app.use('/api', userRoutes);
app.use('/api', freelancerRoutes);
app.use('/api', projectRouter);
app.use('/api', ContractRoutes);
app.use('/api', BidRoutes);
app.use('/api', clientRoutes);
app.use('/api', paymentRoutes);
app.use('/api', reviewRoutes);
const port = process.env.PORT || 5000;


// Error handling middleware
app.use((err, req, res, next) => {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Internal Server Error", message: err.message });
});

// Start server
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
