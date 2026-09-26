const express = require("express");

const controller = require(
  "../controllers/purchase-order.controller"
);

const auth = require(
  "../../../identity/auth/middlewares/auth.middleware"
);

const router = express.Router();

router.get(
  "/",
  auth,
  controller.list
);

router.get(
  "/:id",
  auth,
  controller.findById
);

router.post(
  "/",
  auth,
  controller.create
);

router.put(
  "/:id",
  auth,
  controller.update
);

router.delete(
  "/:id",
  auth,
  controller.remove
);

router.post(
  "/:id/receive",
  auth,
  controller.receive
);

module.exports = router;
