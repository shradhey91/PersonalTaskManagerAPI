const authService = require("../services/authService");

async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    const user = await authService.registerUser(username, email, password);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    const result = await authService.loginUser(email, password);

    res.status(200).json({
      message: "login successful",
      token: result.token,
      user: {
        id: result.user.id,
        username: result.user.username,
        email: result.user.email,
      },
    });
  } catch (error) {
    res.status(401).json({
      message: error.message,
    });
  }
}

module.exports = {
  register,
  login,
};
