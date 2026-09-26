const express = require("express");

const controller = require(
  "../controllers/stock-movement.controller"
);

const auth = require(
  "../../../identity/auth/middlewares/auth.middleware"
);

const router = express.Router();

router.get("/", auth, controller.list);

router.post("/", auth, controller.create);

module.exports = router;
