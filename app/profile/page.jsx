"use client";

import React, { useState } from "react";

const InstagramBlueBadgeRegister = () => {
  const [user, setUser] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    category: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Application submitted:", formData);
    alert("Successfully registered!\nYou will get Blue Badge update in 24–48 hours.");
  };

  // ---------- SUBMITTED SCREEN ----------
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-sm sm:max-w-md bg-white rounded-xl shadow-md p-6 sm:p-8 text-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Instagram_logo.svg/256px-Instagram_logo.svg.png"
            alt="Instagram"
            className="mx-auto h-10 sm:h-12 mb-4"
          />
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Application Submitted 🎉
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Thank you for applying. Our team will review your request.
          </p>
        </div>
      </div>
    );
  }

  // ---------- FORM ----------
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-white rounded-xl shadow-md p-5 sm:p-8">

        {/* Logo */}
        <div className="text-center mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Instagram_logo.svg/256px-Instagram_logo.svg.png"
            alt="Instagram"
            className="mx-auto h-10 sm:h-12"
          />
          <h2 className="mt-4 text-xl sm:text-2xl font-bold text-gray-900">
            Apply for Blue Badge
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-gray-600">
            Verify your identity on Instagram
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 text-sm sm:text-base border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="text"
            name="username"
            placeholder="Instagram Username"
            value={formData.username}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 text-sm sm:text-base border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 text-sm sm:text-base border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 text-sm sm:text-base border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Category</option>
            <option value="government">Government</option>
            <option value="business">Business</option>
            <option value="brand">Brand</option>
            <option value="entertainment">Entertainment</option>
            <option value="sports">Sports</option>
            <option value="news">News</option>
            <option value="other">Other</option>
          </select>


          <button
            type="submit"
            className="w-full py-3 text-sm sm:text-base font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition"
          >
            Submit Application
          </button>

        </form>
      </div>
    </div>
  );
};

export default InstagramBlueBadgeRegister;
