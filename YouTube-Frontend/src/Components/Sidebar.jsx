// src/components/Sidebar.jsx
import { FaHome, FaFire, FaUpload } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="hidden md:block w-64 h-screen bg-black text-white fixed top-0 left-0 pt-20 px-4 border-r border-gray-800">
      <nav className="flex flex-col gap-6">
        <Link to="/" className="hover:text-red-500 flex items-center gap-2">
          <FaHome /> Home
        </Link>
        <Link to="/upload" className="hover:text-red-500 flex items-center gap-2">
          <FaUpload /> Upload
        </Link>
        <Link to="/trending" className="hover:text-red-500 flex items-center gap-2">
          <FaFire /> Trending
        </Link>
      </nav>
    </div>
  );
}
