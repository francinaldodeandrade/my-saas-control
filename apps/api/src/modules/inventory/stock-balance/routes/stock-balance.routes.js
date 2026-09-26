const express = require("express");

const controller = require(
  "../controllers/stock-balance.controller"
);

const auth = require(
  "../../../identity/auth/middlewares/auth.middleware"
);

const router = express.Router();

router.get(
  "/:productId",
  auth,
  controller.getBalance
);

module.exports = router;
