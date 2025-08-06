import LikeDislike from "./LikeDislike";

const VideoPlayerSection = ({ video }) => {
  return (
    <div className="flex-1">
      <video
        className="w-full h-[500px] rounded-lg"
        src={`http://localhost:3001/uploads/${video.videoUrl}`}
        controls
      />
      <LikeDislike videoId={video._id} />
      <p className="mt-3 text-lg font-semibold">{video.title}</p>
      <p className="text-gray-400">{video.description}</p>
    </div>
  );
};

export default VideoPlayerSection;
