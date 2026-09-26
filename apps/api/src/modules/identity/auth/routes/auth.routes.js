const express = require("express");

const controller = require(
  "../controllers/auth.controller"
);

const auth = require(
  "../middlewares/auth.middleware"
);

const router = express.Router();

router.post("/login", controller.login);
router.get("/me", auth, controller.me);


module.exports = router;

