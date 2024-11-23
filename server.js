const express = require("express");
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const clientRoutes = require('./services/routes/clientRoutes.js');
const paymentRoutes = require('./services/routes/paymentRoutes.js');
const reviewRoutes = require('./services/routes/reviewRoutes.js');

 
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
app.use('/api', clientRoutes);
app.use('/api', paymentRoutes);
app.use('/api', reviewRoutes);
 
const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

