const express = require("express");

const router = express.Router();

router.get("/", (req, res, next) => {

  next(
    new Error(
      "Teste Middleware Global"
    )
  );

});

module.exports = router;
