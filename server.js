const express = require("express");
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const projectRouter = require('./services/routes/HustleHubRoutes.js');
 
dotenv.config();
 
const app = express();
app.use(express.json()); // for parsing application/json
// MongoDB connection
mongoose.connect(process.env.MONGO_CONNECTION, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected'))
  .catch((error) => console.log(error));
 
// Use the project routes
app.use('/api', projectRouter);
 
const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

