const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

// Route imports
const userRoutes = require("./service/routers/UserRoutes.js");
const freelancerRoutes = require("./service/routers/FreelancerRoutes.js");
const projectRouter = require("./services/routes/ProjectRoutes.js");
const contractRoutes = require("./services/routes/ContractRoutes.js");
const bidRoutes = require("./services/routes/BidRoutes.js");
const clientRoutes = require("./services/routes/ClientRoutes.js");
const paymentRoutes = require("./services/routes/PaymentRoutes.js");
const reviewRoutes = require("./services/routes/ReviewRoutes.js");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// MongoDB Connection
mongoose
    .connect(process.env.MONGO_CONNECTION, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err.message);
    });

// Mount routes
app.use("/api/users", userRoutes);
app.use("/api/freelancers", freelancerRoutes);
app.use("/api/projects", projectRouter);
app.use("/api/contracts", contractRoutes);
app.use("/api/bids", bidRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reviews", reviewRoutes);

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
