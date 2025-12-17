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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { data } = await axios.post(
        "/api/auth?register=true",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setMessage(data.message || "Login successful");
      router.push("/profile"); // ✅ single redirect
    } catch (error) {
      setMessage("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0f14] to-black flex flex-col items-center justify-center text-white">

      <div className="w-full max-w-sm bg-[#0f1419] border border-gray-700 rounded-sm px-10 py-8 shadow-2xl">
        <h1 className="text-4xl text-center mb-8" style={{ fontFamily: "cursive" }}>
          Instagram
        </h1>

        {message && (
          <p className="text-center text-sm text-red-400 mb-3">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            placeholder="Phone number, username, or email"
            className="w-full bg-[#121212] border border-gray-700 text-sm px-3 py-2 rounded focus:outline-none"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full bg-[#121212] border border-gray-700 text-sm px-3 py-2 rounded focus:outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-blue-400 font-semibold"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#4f5bd5] hover:bg-[#5c6cff] transition text-sm font-semibold py-2 rounded"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <div className="flex items-center my-5">
          <div className="flex-1 h-px bg-gray-700" />
          <span className="px-4 text-xs text-gray-400 font-semibold">OR</span>
          <div className="flex-1 h-px bg-gray-700" />
        </div>

        <button
          className="flex items-center justify-center gap-2 w-full text-sm font-semibold text-blue-500"
          onClick={() => alert("Facebook login disabled")}
        >
          <span className="text-lg">ⓕ</span>
          Log in with Facebook
        </button>

        <p className="text-center text-xs text-gray-400 mt-4 cursor-pointer">
          Forgot password?
        </p>
      </div>

      <div className="w-full max-w-sm border border-gray-700 rounded-sm text-center py-4 mt-3 text-sm">
        <span className="text-gray-300">Don't have an account? </span>
        <span className="text-blue-500 font-semibold cursor-pointer">Sign up</span>
      </div>
    </div>
  );
}
