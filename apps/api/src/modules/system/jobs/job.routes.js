const express = require("express");

const controller = require(
  "./job.controller"
);

const router = express.Router();

router.post(
  "/email",
  controller.email
);

router.post(
  "/stock-test",
  controller.stockTest
);

module.exports = router;
