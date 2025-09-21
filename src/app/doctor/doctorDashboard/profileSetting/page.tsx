"use client";

import { useState } from "react";
import { mockDoctor } from "../data";

const ProfileSettingsPage = () => {
  const [name, setName] = useState(mockDoctor.name);
  const [email, setEmail] = useState("doctor@example.com");
  const [phone, setPhone] = useState("+91 9876543210");
  const [department, setDepartment] = useState("Cardiology");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleProfileSave = () => {
    alert("Profile updated successfully!");
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password updated successfully!");
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold mb-4 text-emerald-500">Profile Settings</h1>

      {/* Profile Info Card */}
      <div className="bg-blue-50 shadow-xl rounded-2xl p-6 space-y-6 hover:shadow-2xl transition">
        <h2 className="text-2xl font-semibold text-blue-500">Profile Information</h2>

        <div className="flex flex-col md:flex-row gap-6 items-center">
          {/* Profile Picture */}
          <div>
            <img
              src="/images/founder.jpg"
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover shadow-lg"
            />
            <input type="file" className="mt-2" />
          </div>

          {/* Profile Fields */}
          <div className="flex-1 space-y-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full p-3 rounded-xl shadow-inner border-none outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full p-3 rounded-xl shadow-inner border-none outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone"
              className="w-full p-3 rounded-xl shadow-inner border-none outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="Department"
              className="w-full p-3 rounded-xl shadow-inner border-none outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>

        <button
          className="px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 shadow-md transition"
          onClick={handleProfileSave}
        >
          Save Changes
        </button>
      </div>

      {/* Change Password Card */}
      <div className="bg-yellow-50 shadow-xl rounded-2xl p-6 space-y-6 hover:shadow-2xl transition">
        <h2 className="text-2xl font-semibold text-yellow-800">Change Password</h2>
        <div className="space-y-4">
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Current Password"
            className="w-full p-3 rounded-xl shadow-inner border-none outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New Password"
            className="w-full p-3 rounded-xl shadow-inner border-none outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            className="w-full p-3 rounded-xl shadow-inner border-none outline-none focus:ring-2 focus:ring-yellow-300"
          />
        </div>
        <button
          className="px-6 py-3 bg-yellow-600 text-white rounded-2xl hover:bg-yellow-700 shadow-md transition"
          onClick={handlePasswordChange}
        >
          Update Password
        </button>
      </div>
    </div>
  );
};

export default ProfileSettingsPage;
