const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");


router.post("/create_payment_url", paymentController.createPayment);


module.exports = router;
