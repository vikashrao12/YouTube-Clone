const express = require("express");
const router = express.Router();
const verifyToken = require("../Middleware/verifyToken");
const { addComment, getComments, deleteComment } = require("../Controller/commentsController");

router.post("/:videoId", verifyToken, addComment);
router.get("/:videoId", getComments);
router.delete("/:id",verifyToken,deleteComment);

module.exports = router;
