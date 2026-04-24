const express = require('express');
const { registerUser } = require('../Controller/user_controller');

const router = express.Router();

// Registration Route
router.post('/user', registerUser);

module.exports = router;
