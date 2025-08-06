import React from "react";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import API from "../utils/api";

const SuggestedVideo = () => {


  const { id } = useParams();
  const [suggestedVideos, setSuggestedVideos] = useState([]);


  useEffect(() => {
    axios
    API.get("/video")
      .then((res) => setSuggestedVideos(res.data))
      .catch((err) => console.log(err));

  }, [id])
  return (
    <div className="w-full lg:w-[400px] space-y-4">
      <h3 className="text-lg font-semibold mb-2">Suggested Videos</h3>
      {suggestedVideos
        .filter((v) => v._id !== id)
        .map((v) => (
          <Link
            to={`/watch/${v._id}`}
            key={v._id}
            className="flex gap-3 hover:bg-gray-800 p-2 rounded-lg transition"
          >
            <img
              src={`http://localhost:3001/uploads/${v.thumbnailUrl}`}
              alt="thumbnail"
              className="w-full h-48 object-contain bg-black"
            />
            <div className="flex flex-col">
              <p className="text-sm font-medium">{v.title}</p>
              <p className="text-xs text-gray-400">
                {v.description.slice(0, 50)}...
              </p>
            </div>
          </Link>
        ))}
    </div>
  );
};

export default SuggestedVideo;