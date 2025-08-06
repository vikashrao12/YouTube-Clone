const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, "secret123", (err, decoded) => {
      if (err) return res.status(403).json({ message: "Invalid token" });

      req.userId = decoded.id; // token me se user id nikaal ke request me daal diya
      next(); // agle step pe jao (controller)
    });
  } catch (err) {
    res.status(500).json({ message: "Token verification failed", error: err.message });
  }
};

module.exports = verifyToken;
