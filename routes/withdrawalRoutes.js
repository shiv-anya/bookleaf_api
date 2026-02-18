const express = require("express");
const router = express.Router();
const withdrawalsController = require("../controllers/withdrawalController");

router.post("/", withdrawalsController.createWithdrawal);

module.exports = router;
