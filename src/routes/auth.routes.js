const express = require("express");
const router = express.Router();
const AuthController = require("../controller/auth.controller");
const { isAuth } = require("../middleware/authMiddleware");

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

// a protected route
router.get("/me", isAuth, AuthController.getMe);

module.exports = router;