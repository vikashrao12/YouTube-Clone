import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import Comment from "../Components/Comments";
import SuggestedVideo from "../Components/SuggestedVideos";
import VideoPlayerSection from "../Components/VideoPlayerSection";

const WatchVideo = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [suggestedVideos, setSuggestedVideos] = useState([]);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserId(decoded.id);
      } catch (err) {
        console.error("Token decode error", err);
      }
    }
  }, []);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/api/video/${id}`)
      .then((res) => setVideo(res.data))
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:3001/api/video")
      .then((res) => setSuggestedVideos(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!video) return <div className="text-white p-6">Loading...</div>;

  return (
    <div className="bg-black min-h-screen text-white">
      <div className="flex flex-col lg:flex-row p-4 lg:p-8 gap-6">
        {/* LEFT: Video + Comments */}
        <div className="flex-1">
          <VideoPlayerSection video={video} />
          <Comment videoId={id} userId={userId} />
        </div>

        {/* RIGHT: Suggested Videos */}
        <SuggestedVideo videos={suggestedVideos} />
      </div>
    </div>
  );
};

export default WatchVideo;
