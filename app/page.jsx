"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import axios from "axios";

export default function InstagramDarkLogin() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { data } = await axios.post("/api/auth", formData);
      setMessage(data.message || "Success");
      router.push("/profile");
    } catch (error) {
      setMessage("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0f14] to-black flex items-center justify-center px-4 py-8 text-white">

      <div className="w-full max-w-sm sm:max-w-md bg-[#0f1419] border border-gray-700 rounded-xl px-6 sm:px-10 py-8 shadow-2xl">

        {/* Logo */}
        <h1
          className="text-3xl sm:text-4xl text-center mb-6"
          style={{ fontFamily: "cursive" }}
        >
          Instagram
        </h1>

        {message && (
          <p className="text-center text-xs sm:text-sm text-red-400 mb-4">
            {message}
          </p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            placeholder="Phone number, username, or email"
            className="w-full bg-[#121212] border border-gray-700 text-sm sm:text-base px-4 py-3 rounded-lg focus:outline-none focus:border-gray-500"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Password"
              className="w-full bg-[#121212] border border-gray-700 text-sm sm:text-base px-4 py-3 rounded-lg focus:outline-none focus:border-gray-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs sm:text-sm text-blue-400 font-semibold"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-[#4f5bd5] hover:bg-[#5c6cff] transition text-sm sm:text-base font-semibold active:scale-[0.98]"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-700" />
          <span className="px-4 text-xs text-gray-400 font-semibold">OR</span>
          <div className="flex-1 h-px bg-gray-700" />
        </div>

        <button
          className="flex items-center justify-center gap-2 w-full text-sm sm:text-base font-semibold text-blue-500"
          onClick={() => alert("Facebook login disabled")}
        >
          <span className="text-lg">ⓕ</span>
          Log in with Facebook
        </button>

        <p className="text-center text-xs sm:text-sm text-gray-400 mt-5 cursor-pointer">
          Forgot password?
        </p>
      </div>

      {/* Signup */}
      <div className="absolute bottom-6 w-full max-w-sm sm:max-w-md text-center text-sm border border-gray-700 rounded-lg py-4 text-gray-300">
        Don't have an account?{" "}
        <span className="text-blue-500 font-semibold cursor-pointer">
          Sign up
        </span>
      </div>
    </div>
  );
}
