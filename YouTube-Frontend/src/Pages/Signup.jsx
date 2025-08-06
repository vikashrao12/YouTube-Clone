import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

export default function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setErrors({});

    const newErrors = {};


    if (!formData.username.trim()) newErrors.username = "Username is required";

    if (!formData.email.includes("@"))
      newErrors.email = "Please enter a valid email";

    if (
      formData.password.length < 5 ||
      !/\d/.test(formData.password) ||
      !/[A-Z]/.test(formData.password)
    ) {
      newErrors.password =
        "Password must be 5 characters with a number and uppercase letter";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await API.post("/auth/signup", formData);
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      const msg = err.response?.data?.message || "Signup failed";

      if (msg.includes("Username")) {
        setErrors({ username: msg });
      } else if (msg.includes("Email")) {
        setErrors({ email: msg });
      } else {
        setErrors({ general: msg });
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <form
        onSubmit={handleSignup}
        className="bg-black p-8 rounded-lg shadow-lg w-96 space-y-4"
      >
        <h2 className="text-2xl font-bold">Sign Up</h2>

        {/* General error (optional) */}
        {errors.general && (
          <p className="text-red-500 text-sm -mt-2">{errors.general}</p>
        )}

        <div>
          <input
            type="text"
            placeholder="Username"
            className="w-full p-2 bg-gray-800 rounded"
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1">{errors.username}</p>
          )}
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 bg-gray-800 rounded"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 bg-gray-800 rounded"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <button className="w-full bg-red-600 p-2 rounded">Sign Up</button>
      </form>
    </div>
  );
}
