const express = require("express");
const router = express.Router();
const authorsController = require("../controllers/authorController");

router.get("/", authorsController.getAllAuthors);
router.get("/:id", authorsController.getAuthorById);
router.get("/:id/sales", authorsController.getAuthorSales);
router.get("/:id/withdrawals", authorsController.getAuthorWithdrawals);

module.exports = router;
