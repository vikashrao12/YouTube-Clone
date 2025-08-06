const Video = require("../Model/VideoModel");

exports.uploadVideo = async (req, res) => {
  try {
    const { title, description } = req.body;
  
      const videoFile = req.files["video"]?.[0];
      const thumbnailFile = req.files["thumbnail"]?.[0];

      const videoUrl = videoFile.filename;
      const thumbnailUrl = thumbnailFile.filename;

    const newVideo = new Video({
      userId: req.userId,
      title,
      description,
      videoUrl,
      thumbnailUrl
    });
    await newVideo.save();
    res.status(201).json({ message: "Video uploaded", video: newVideo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getVideoById = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });
    
    video.views += 1;
    await video.save();

    res.json(video);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.likeVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });

    if (!video.likes.includes(req.userId)) {
      video.likes.push(req.userId);
      video.dislikes = video.dislikes.filter(id => id.toString() !== req.userId);
    }
    await video.save();
    res.json({ message: "Liked video" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.dislikeVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });

    if (!video.dislikes.includes(req.userId)) {
      video.dislikes.push(req.userId);
      video.likes = video.likes.filter(id => id.toString() !== req.userId);
    }
    await video.save();
    res.json({ message: "Disliked video" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    if (video.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'You are not allowed to delete this video' });
    }

    // ✅ Instead of video.remove()
    await Video.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Video deleted successfully' });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getVideosByUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const videos = await Video.find({ userId: userId });
    res.status(200).json(videos);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};