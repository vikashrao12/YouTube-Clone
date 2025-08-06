// src/components/LikeDislike.jsx
import { useEffect, useState } from 'react';
import API from '../utils/api';
import { FaThumbsDown, FaThumbsUp } from "react-icons/fa";

export default function LikeDislike({ videoId }) {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const token = localStorage.getItem("token");

  useEffect(() => {
    // Fetch full video data
    API.get(`/video/${videoId}`)
      .then(res => {
        setLikes(res.data.likes.length || 0);
        setDislikes(res.data.dislikes.length || 0);
      })
      .catch(err => {
        console.error("Error fetching video details:", err);
      });
  }, [videoId]);

  const like = async () => {
    try {
      await API.post(`/video/${videoId}/like`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setLikes(prev => prev + 1);
    } catch (err) {
      console.error("Error liking video:", err);
    }
  };

  const dislike = async () => {
    try {
      await API.post(`/video/${videoId}/dislike`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setDislikes(prev => prev + 1);
    } catch (err) {
      console.error("Error disliking video:", err);
    }
  };

  return (
    <div className="flex items-center gap-4 mt-3">
      <button className="flex items-center gap-1 text-white px-4 py-2 rounded hover:bg-gray-800 transition" onClick={like}>
        <FaThumbsUp /> Like ({likes})
      </button>
      <button className="flex items-center gap-1 text-white px-4 py-2 rounded hover:bg-gray-800 transition" onClick={dislike}>
        <FaThumbsDown /> Dislike ({dislikes})
      </button>
      <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition">
        Subscribe
      </button>
    </div>
  );
}
