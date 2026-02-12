import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { EyeIcon, EyeSlashIcon, XMarkIcon } from "@heroicons/react/24/solid";

const Signup = () => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !address || !email || !password) {
      setError("Please fill all fields");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email address");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      await signup(email, password, name, address);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <form className="w-96 p-6 rounded shadow-md bg-white" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>
        {error && <p className="text-red-500 mb-3 text-center">{error}</p>}

        {/* Name */}
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-2 border rounded pr-10"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {name && (
            <XMarkIcon
              className="w-5 h-5 text-gray-400 absolute right-2 top-2 cursor-pointer"
              onClick={() => setName("")}
            />
          )}
        </div>

        {/* Address */}
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Address"
            className="w-full p-2 border rounded pr-10"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          {address && (
            <XMarkIcon
              className="w-5 h-5 text-gray-400 absolute right-2 top-2 cursor-pointer"
              onClick={() => setAddress("")}
            />
          )}
        </div>

        {/* Email */}
        <div className="relative mb-3">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded pr-10"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {email && (
            <XMarkIcon
              className="w-5 h-5 text-gray-400 absolute right-2 top-2 cursor-pointer"
              onClick={() => setEmail("")}
            />
          )}
        </div>

        {/* Password */}
        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full p-2 border rounded pr-10"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password" 
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
        >
          Sign Up
        </button>

        <p className="mt-3 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;