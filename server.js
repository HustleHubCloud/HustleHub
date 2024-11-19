
const express = require("express");
const mongoose = require('mongoose');
// const dotenv = require('dotenv');
const userRoutes = require('./service/routers/UserRoutes.js')
const bodyParser = require('body-parser');
const freelancerRoutes = require('./service/routers/freelancerRoutes.js');
const projectRouter = require('./services/routes/ProjectRoutes.js');
require('dotenv').config();

// dotenv.config();
const app = express();
app.use(bodyParser.json());
app.use(express.json());

mongoose.connect(process.env.MONGODB_CONNECTION, {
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
const port = process.env.PORT;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

