// src/components/Navbar.jsx
import { FaYoutube, FaSearch, FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user } = useContext(AuthContext);

  return (
    <aside>
      <div className="flex items-center justify-between px-4 py-2 bg-black text-white shadow-md sticky top-0 z-50">
        {/* Logo */}
        <div className="flex items-center gap-2 text-red-600 text-2xl font-bold">
          <FaYoutube />
          <span>YouTube</span>
        </div>

        {/* Search Bar */}
        <div className="flex items-center bg-gray-800 rounded-full w-1/2">
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent w-full px-4 py-2 focus:outline-none"
          />
          <button className="px-4">
            <FaSearch />
          </button>
        </div>

        {/* Right Side - User Actions */}
        <div className="text-2xl flex items-center gap-4">
          {!user ? (
            <>
              <Link
                to="/login"
                className="text-sm px-4 py-2 rounded bg-red-600 hover:bg-red-700"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="text-sm px-4 py-2 rounded bg-gray-700 hover:bg-gray-800"
              >
                Signup
              </Link>
            </>
          ) : (
            <Link to="/profile" className="flex items-center gap-2 text-sm">
              <FaUserCircle className="text-3xl" />
              <span>{user.username}</span>
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
