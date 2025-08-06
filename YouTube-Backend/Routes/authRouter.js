const express = require("express");
const router = express.Router();
const { signup, login,getProfile } = require("../Controller/authCotroller");
const verifyToken = require("../Middleware/verifyToken");

router.post("/signup", signup);
router.post("/login", login);
router.get('/profile', verifyToken, getProfile);
module.exports = router;
