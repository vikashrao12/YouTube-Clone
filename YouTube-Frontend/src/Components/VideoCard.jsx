// src/components/VideoCard.jsx
import { Link } from 'react-router-dom';

export default function VideoCard({ video }) {
  return (
    <Link to={`/video/${video._id}`}>
      <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden text-white hover:scale-105 transition-transform cursor-pointer">
        <img
          src={`http://localhost:3001/uploads/${video.thumbnailUrl}`}
          alt="thumbnail"
          className="w-full h-48 object-contain bg-black"
        />


        <div className="p-3">
          <h3 className="text-lg font-semibold">{video.title}</h3>
          <p className="text-sm text-gray-400">{video.channelName || "Unknown"}</p>
          <p className="text-sm text-gray-400">{video.views} views</p>
        </div>
      </div>
    </Link>
  );
}
