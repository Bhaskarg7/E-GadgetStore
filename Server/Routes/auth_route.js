const express = require("express");
const router = express.Router();
const { loginUser } = require("../Controller/auth_controller");

router.post("/login", loginUser);

module.exports = router;
