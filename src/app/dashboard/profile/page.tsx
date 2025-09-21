"use client";

import { useState } from "react";
import {
  ProfileUser,
  profileUser,
  FamilyMember,
  Phone,
} from "../dashboardData";
import { nanoid } from "nanoid";
export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileUser>(profileUser);
  const [isEditing, setIsEditing] = useState(false);

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name.startsWith("phone-")) {
      const id = name.split("-")[1];
      setProfile({
        ...profile,
        phones: profile.phones.map((p) =>
          p.id === id ? { ...p, number: value } : p
        ),
      });
    } else if (name.startsWith("family-relation-")) {
      const id = name.split("-")[2];
      setProfile({
        ...profile,
        family: profile.family.map((f) =>
          f.id === id ? { ...f, relation: value } : f
        ),
      });
    } else if (name.startsWith("family-name-")) {
      const id = name.split("-")[2];
      setProfile({
        ...profile,
        family: profile.family.map((f) =>
          f.id === id ? { ...f, name: value } : f
        ),
      });
    } else {
      setProfile({ ...profile, [name]: value });
    }
  };

  // Add / remove phones
  const addPhone = () =>
    setProfile({
      ...profile,
      phones: [...profile.phones, { id: nanoid(), number: "" }],
    });

  const removePhone = (id: string) => {
    if (profile.phones.length > 2)
      setProfile({
        ...profile,
        phones: profile.phones.filter((p) => p.id !== id),
      });
  };

  // Add / remove family
  const addFamily = () =>
    setProfile({
      ...profile,
      family: [...profile.family, { id: nanoid(), relation: "", name: "" }],
    });

  const removeFamily = (id: string) => {
    if (profile.family.length > 2)
      setProfile({
        ...profile,
        family: profile.family.filter((f) => f.id !== id),
      });
  };

  // Save profile
  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Profile saved successfully!");
    setIsEditing(false);
  };

  const inputStyle =
    "w-full p-3 rounded-xl shadow-sm bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 outline-none transition disabled:bg-gray-100";

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl space-y-6">
      {/* Profile Pic */}
      <div className="flex flex-col items-center gap-4">
        <img
          src={profile.profilePic}
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-emerald-500 object-cover"
        />
        <h1 className="text-3xl font-bold text-emerald-600">{profile.name}</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSave} className="space-y-4">
        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleChange}
          placeholder="Full Name"
          className={inputStyle}
          disabled={!isEditing}
          required
        />
        <input
          type="text"
          name="address"
          value={profile.address}
          onChange={handleChange}
          placeholder="Address"
          className={inputStyle}
          disabled={!isEditing}
          required
        />

        {/* Phones */}
        <div className="space-y-2">
          <h2 className="font-semibold text-lg">Phone Numbers</h2>
          {profile.phones.map((phone) => (
            <div key={phone.id} className="flex gap-2 items-center">
              <input
                type="text"
                name={`phone-${phone.id}`}
                value={phone.number}
                onChange={handleChange}
                placeholder="Phone Number"
                className={`${inputStyle} flex-1`}
                disabled={!isEditing}
                required
              />
              {isEditing && profile.phones.length > 2 && (
                <button
                  type="button"
                  onClick={() => removePhone(phone.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              type="button"
              onClick={addPhone}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition"
            >
              Add Phone
            </button>
          )}
        </div>

        {/* Family Members */}
        <div className="space-y-2">
          <h2 className="font-semibold text-lg">Family Members</h2>
          {profile.family.map((member) => (
            <div key={member.id} className="flex gap-2 items-center">
              <input
                type="text"
                name={`family-relation-${member.id}`}
                value={member.relation}
                onChange={handleChange}
                placeholder="Relation"
                className="w-1/2 p-3 rounded-xl shadow-sm bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 outline-none disabled:bg-gray-100"
                disabled={!isEditing}
                required
              />
              <input
                type="text"
                name={`family-name-${member.id}`}
                value={member.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-1/2 p-3 rounded-xl shadow-sm bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 outline-none disabled:bg-gray-100"
                disabled={!isEditing}
                required
              />
              {isEditing && profile.family.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeFamily(member.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              type="button"
              onClick={addFamily}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition"
            >
              Add Family Member
            </button>
          )}
        </div>

        {/* Email */}
        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
          placeholder="Email"
          className={inputStyle}
          disabled={!isEditing}
          required
        />

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 text-white px-6 py-3 rounded-xl hover:bg-yellow-600 transition"
            >
              Edit
            </button>
          )}
          {isEditing && (
            <button
              type="submit"
              className="bg-emerald-500 text-white px-6 py-3 rounded-xl hover:bg-emerald-600 transition"
            >
              Save
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
