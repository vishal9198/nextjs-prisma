"use client";
import axios from "axios";
import { useState } from "react";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="h-screen flex justify-center flex-col">
      <div className="flex justify-center">
        <div className="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100">
          {/* Title */}
          <div className="px-10">
            <div className="text-3xl font-extrabold">Sign up</div>
          </div>

          {/* Username */}
          <div className="pt-2">
            <label className="block mb-2 text-sm text-black font-medium">
              Username
            </label>
            <input
              type="text"
              placeholder="harkirat@gmail.com"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Password */}
          <div className="pt-2">
            <label className="block mb-2 text-sm text-black font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="123456"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Button */}
          <button
            onClick={() => {
              axios.post("/api/user", {
                username,
                password,
              });
            }}
            type="button"
            className="mt-8 w-full text-white bg-gray-800 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5"
          >
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
}
