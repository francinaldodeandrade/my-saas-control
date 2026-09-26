const express = require(
  "express"
);

const auth = require(
  "../../../identity/auth/middlewares/auth.middleware"
);

const controller = require(
  "../controllers/stock-adjustment.controller"
);

const router =
  express.Router();

router.post(
  "/",
  auth,
  controller.create
);

module.exports =
  router;
