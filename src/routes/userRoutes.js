const express = require('express');
const Router = express.Router();
const authenticate = require("../middleware/auth");
const { getMyProfile, updateMyProfile } = require('../controllers/userController');


Router.use(authenticate);

Router.get('/me', getMyProfile);
Router.patch('/me', updateMyProfile);

module.exports = Router