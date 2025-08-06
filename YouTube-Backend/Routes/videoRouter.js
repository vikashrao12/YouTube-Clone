const express = require("express");
const router = express.Router();
const multer = require("multer");
const verifyToken = require("../Middleware/verifyToken");
const {
  uploadVideo,
  getAllVideos,
  getVideoById,
  likeVideo,
  dislikeVideo,
  deleteVideo,
  getVideosByUser
} = require("../Controller/videoController");

// Storage config for multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // create uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Routes
router.post("/upload", verifyToken, upload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 }
  ]), uploadVideo);
router.get("/", getAllVideos);
router.get('/user/:id', getVideosByUser); 
router.get("/:id", getVideoById);
router.post("/:id/like", verifyToken, likeVideo);
router.post("/:id/dislike", verifyToken, dislikeVideo);
router.delete('/:id', verifyToken, deleteVideo);


module.exports = router;
