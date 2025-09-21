"use client";

import { useState } from "react";
import { departments, doctors, timeSlots, fakeUser } from "../dashboardData";

interface AppointmentForm {
  name: string;
  address: string;
  phone: string;
  relation: string;
  healthIssue: string;
  dept: string;
  doctor: string;
  date: string;
  time: string;
}

export default function AppointmentPage() {
  const [mode, setMode] = useState<"self" | "other">("self");

  const [formData, setFormData] = useState<AppointmentForm>({
    name: fakeUser.name,
    address: fakeUser.address,
    phone: fakeUser.phone,
    relation: "",
    healthIssue: "",
    dept: "",
    doctor: "",
    date: "",
    time: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    if (name === "dept") {
      setFormData({ ...formData, dept: value, doctor: "", time: "" });
    } else if (name === "doctor") {
      setFormData({ ...formData, doctor: value, time: "" });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleModeChange = (newMode: "self" | "other") => {
    setMode(newMode);
    if (newMode === "self") {
      setFormData({
        ...formData,
        name: fakeUser.name,
        address: fakeUser.address,
        phone: fakeUser.phone,
        relation: "",
      });
    } else {
      setFormData({
        ...formData,
        name: "",
        address: "",
        phone: "",
        relation: "",
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Appointment booked:", formData);
    alert("Appointment booked successfully!");
    if (mode === "self") {
      setFormData({
        name: fakeUser.name,
        address: fakeUser.address,
        phone: fakeUser.phone,
        relation: "",
        healthIssue: "",
        dept: "",
        doctor: "",
        date: "",
        time: "",
      });
    } else {
      setFormData({
        name: "",
        address: "",
        phone: "",
        relation: "",
        healthIssue: "",
        dept: "",
        doctor: "",
        date: "",
        time: "",
      });
    }
  };

  const fieldStyle =
    "w-full p-3 rounded-xl shadow-sm focus:shadow-md bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-400 outline-none transition";

  return (
    <div className="max-w-2xl mx-auto bg-blue-50 p-8 rounded-2xl shadow-xl space-y-6 ">
      <h1 className="text-3xl font-bold text-emerald-600">
        Book an Appointment
      </h1>

      {/* Mode Toggle */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="mode"
            value="self"
            checked={mode === "self"}
            onChange={() => handleModeChange("self")}
            className="accent-blue-500"
          />
          My Appointment
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="mode"
            value="other"
            checked={mode === "other"}
            onChange={() => handleModeChange("other")}
            className="accent-blue-500"
          />
          Booking for Someone Else
        </label>
      </div>

      {/* Appointment Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "other" && (
          <>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className={fieldStyle}
              required
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className={fieldStyle}
              required
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className={fieldStyle}
              required
            />
            <input
              type="text"
              name="relation"
              placeholder="Relation to Registered User"
              value={formData.relation}
              onChange={handleChange}
              className={fieldStyle}
              required
            />
          </>
        )}

        <textarea
          name="healthIssue"
          placeholder="Describe your health issue..."
          value={formData.healthIssue}
          onChange={handleChange}
          rows={4}
          className={`${fieldStyle} resize-none`}
          required
        ></textarea>

        <select
          name="dept"
          value={formData.dept}
          onChange={handleChange}
          className={fieldStyle}
          required
        >
          <option value="">Select Department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        <select
          name="doctor"
          value={formData.doctor}
          onChange={handleChange}
          className={fieldStyle}
          required
        >
          <option value="">Select Doctor</option>
          {doctors
            .filter((doc) => !formData.dept || doc.dept === formData.dept)
            .map((doc) => (
              <option key={doc.id} value={doc.name}>
                {doc.name}
              </option>
            ))}
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={fieldStyle}
          required
        />

        <select
          name="time"
          value={formData.time}
          onChange={handleChange}
          className={fieldStyle}
          required
        >
          <option value="">Select Time</option>
          {formData.doctor &&
            doctors
              .find((doc) => doc.name === formData.doctor)
              ?.availableTimes.map((time, idx) => (
                <option key={idx} value={time}>
                  {time}
                </option>
              ))}
        </select>

        <button
          type="submit"
          className="w-full bg-emerald-500 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:bg-emerald-600 transition"
        >
          Book Appointment
        </button>
      </form>
    </div>
  );
}
