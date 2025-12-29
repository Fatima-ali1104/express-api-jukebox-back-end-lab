// dotenv
const dotenv = require('dotenv');

dotenv.config();
// mongoose
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on('connected', () => {
  console.log('Connected to DB');
});
// express
const express = require('express');

const app = express();
// Controllers
const morgan = require('morgan');
const trackCtrl = require('./controllers/trecks');

// Middleware

app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/tracks', trackCtrl);

app.listen(3000, () => {
  console.log('Express is ready');
});