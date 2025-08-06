// src/Pages/Profile.jsx

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:3001/api/video/user/${user.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setVideos(res.data);
      } catch (err) {
        setError("Failed to load videos.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user && user.id) {
      fetchVideos();
    }
  }, [user?.id]); // dependency me sirf user.id


  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3001/api/video/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setVideos((prev) => prev.filter((video) => video._id !== id));
    } catch (err) {
      console.error("Error deleting video:", err);
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit-video/${id}`);
  };

  if (!user) return <p className="text-white ml-60">Please log in.</p>;

  return (
    <div className="bg-black min-h-screen text-white p-6 ml-60">
      <div className="max-w-6xl mx-auto">
        <div className="border-b border-gray-700 pb-4 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Welcome - {user.username}</h1>
              <h1 className="text-xl font-light mt-1">Email - {user.email}</h1>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>


        <h2 className="text-2xl font-semibold mb-4">Your Uploaded Videos</h2>

        {loading ? (
          <p className="text-gray-400">Loading videos...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : videos.length === 0 ? (
          <p className="text-gray-400">No videos uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <div
                key={video._id}
                className="bg-gray-900 p-4 rounded-xl shadow-md hover:shadow-lg transition duration-300"
              >
                <video
                  src={`http://localhost:3001/uploads/${video.videoUrl}`}
                  className="w-full h-40 object-cover rounded-lg"
                  controls
                />
                <h3 className="text-lg mt-3 font-medium truncate">{video.title}</h3>
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => handleEdit(video._id)}
                    className="bg-yellow-500 px-4 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(video._id)}
                    className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>

  );
};

export default Profile;
