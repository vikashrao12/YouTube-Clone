import { useState } from "react";
import axios from "axios";
import { FaChevronDown, FaChevronUp, FaTrash } from "react-icons/fa";

const CommentsSection = ({ videoId, userId }) => {
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);

  const fetchComments = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/api/comments/${videoId}`);
      setComments(res.data);
    } catch (err) {
      console.error("Error fetching comments", err);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const token = localStorage.getItem("token");

    try {
      const res = await axios.post(
        `http://localhost:3001/api/comments/${videoId}`,
        { comment: commentText },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComments(res.data); // Server returns updated comments
      setCommentText("");
    } catch (err) {
      console.log("Comment error:", err);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3001/api/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleComments = async () => {
    if (!showComments) await fetchComments();
    setShowComments((prev) => !prev);
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">Comments</h3>
        <button
          onClick={handleToggleComments}
          className="flex items-center text-blue-500 hover:text-blue-400 text-sm"
        >
          {showComments ? (
            <>
              <FaChevronUp className="mr-1" /> Hide Comments
            </>
          ) : (
            <>
              <FaChevronDown className="mr-1" /> Show Comments
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleCommentSubmit} className="mb-4">
        <input
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          className="w-full p-2 rounded bg-gray-800 text-white border border-gray-600"
          placeholder="Add a comment..."
        />
        <button
          type="submit"
          className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white"
        >
          Comment
        </button>
      </form>

      {showComments && (
        <div className="space-y-2 transition-all duration-300">
          {comments.map((c, index) => (
            <div
              key={index}
              className="p-3 bg-gray-900 rounded shadow flex justify-between items-start"
            >
              <div>
                <p className="text-sm font-semibold">
                  {c.userId?.username || "Anonymous"}
                </p>
                <p className="text-base">{c.comment}</p>
                <span className="text-xs text-gray-500">
                  {new Date(c.createdAt).toLocaleString()}
                </span>
              </div>

              {c.userId?._id === userId && (
                <button
                  onClick={() => handleDeleteComment(c._id)}
                  className="text-red-500 hover:text-red-400 ml-4"
                  title="Delete comment"
                >
                  <FaTrash />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {showComments && comments.length === 0 && (
        <p className="text-sm text-gray-500">No comments yet.</p>
      )}
    </div>
  );
};

export default CommentsSection;
