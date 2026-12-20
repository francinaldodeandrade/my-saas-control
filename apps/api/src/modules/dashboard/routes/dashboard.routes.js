const express = require("express");

const router = express.Router();

const controller = require(
  "../controllers/dashboard.controller"
);

const auth = require(
  "../../identity/auth/middlewares/auth.middleware"
);

router.get(
  "/",
  auth,
  controller.getStats
);

module.exports = router;