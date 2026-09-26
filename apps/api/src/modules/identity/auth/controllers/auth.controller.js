const authService = require("../services/auth.service");

async function login(req, res) {
  try {
    const { email, password } = req.body;

    const result = await authService.login(
      email,
      password
    );

    return res.json(result);
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
}

async function me(req, res) {
  try {
    const result = await authService.me(
      req.user.userId
    );

    return res.json(result);
  } catch (error) {
    return res.status(404).json({
      message: error.message,
    });
  }
}

module.exports = {
  login,
  me,
};

