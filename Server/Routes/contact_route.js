const express = require("express");
const router = express.Router();
const contactController = require("../Controller/contact_controller");

// Routes
router.post("/", contactController.createContact);
router.get("/", contactController.getContacts);

module.exports = router;
