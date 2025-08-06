const Comment = require("../model/CommentsModel");

exports.addComment = async (req, res) => {
  try {
    const { comment } = req.body;
    const newComment = new Comment({
      userId: req.userId,
      videoId: req.params.videoId,
      comment,
    });
    await newComment.save();
    const allComments = await Comment.find({ videoId: req.params.videoId }).populate("userId", "username");

res.status(201).json(allComments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ videoId: req.params.videoId }).populate("userId", "username");
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

};

exports.deleteComment = async (req, res) => {
  try {
    const commentId = req.params.id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    if (comment.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized to delete this comment" });
    }

    await Comment.findByIdAndDelete(commentId);

    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Delete comment error:", error);
    res.status(500).json({ message: "Failed to delete comment" });
  }
};
