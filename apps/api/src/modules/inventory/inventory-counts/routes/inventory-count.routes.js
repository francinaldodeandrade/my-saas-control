const express = require("express");

const auth = require(
  "../../../identity/auth/middlewares/auth.middleware"
);

const controller = require(
  "../controllers/inventory-count.controller"
);

const router = express.Router();

router.post(
  "/",
  auth,
  controller.create
);

module.exports = router;
