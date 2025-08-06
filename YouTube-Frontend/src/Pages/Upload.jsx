// src/pages/Upload.jsx
import { useState } from 'react';
import API from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function Upload() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoFile: null,
    thumbnail: null,

  });
  const navigate = useNavigate();

  const handleUpload = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('video', formData.videoFile);
    data.append('thumbnail', formData.thumbnail)


    try {
      const res = await API.post('/video/upload', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert("Upload Success!");
      navigate('/');
    } catch (err) {
      alert("Upload Failed");
      console.error(err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
      <form onSubmit={handleUpload} className="bg-black p-6 rounded-lg w-full max-w-md space-y-4">
        <h2 className="text-xl font-bold text-red-500">Upload Video</h2>
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 bg-gray-800 rounded"
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="w-full p-2 bg-gray-800 rounded"
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
        <input
          type="file"
          accept="video/*"
          className="w-full p-2 bg-gray-800 rounded"
          onChange={(e) => setFormData({ ...formData, videoFile: e.target.files[0] })}
        />
        <input
          type="file"
          accept="image*"
          className="w-full p-2 bg-gray-800 rounded"
          onChange={(e) => setFormData({ ...formData, thumbnail: e.target.files[0] })}
        />

        <button className="w-full bg-red-600 p-2 rounded">Upload</button>
      </form>
    </div>
  );
}
