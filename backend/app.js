const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const loginRoutes = require('./utils/routes/login');
const registerRoutes = require('./utils/routes/register');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(cookieParser());

// Rutas
app.use('./utils/routes/login.js', loginRoutes);
app.use('./utils/routes/register.js', registerRoutes);

module.exports = app;
