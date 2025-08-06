// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import API from '../utils/api';
import VideoCard from '../Components/VideoCard';

export default function Home() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    API.get('/video').then((res) => setVideos(res.data));
  }, []);

  return (
    <>


      <div className="ml-64 p-4 bg-gray-900 min-h-screen text-white grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {videos.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </>
  );
}
