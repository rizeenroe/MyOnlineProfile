"use client";

import React, { useState } from "react";

export default function Post() {
  const [postContent, setPostContent] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPostContent(event.target.value);
  };

  const handleSubmit = () => {
    if (postContent.trim()) {
      console.log("Post submitted:", postContent);
      setPostContent('');
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto flex items-center space-x-3">
      {/* Avatar */}
      <div className="w-10 h-10">
        <img
            src="/profile_no_pfp.png"
            alt="profile pic"
            className="w-full h-full rounded-full object-cover"
        />
    </div>
      {/* Input and Button */}
      <div className="flex-1 flex items-center space-x-2">
        <input
          type="text"
          value={postContent}
          onChange={handleChange}
          placeholder="What's happening?"
          className="flex-1 bg-gray-100 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 disabled:opacity-50"
          disabled={postContent.trim() === ''}
        >
          Post
        </button>
      </div>
    </div>
  );
}