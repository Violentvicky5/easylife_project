"use client";

import { useState } from "react";
import { patients, Patient } from "../data"; // adjust path

const AddReportPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [activeTab, setActiveTab] = useState<"prescription" | "lab" | "message">("prescription");

  // Filter patients by name, id, or phone
  const filteredPatients = patients.filter((p) =>
    [p.name, p.id, p.phone].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Sort by requestedDate descending (today first)
  const sortedPatients = [...(searchTerm ? filteredPatients : patients)].sort(
    (a, b) => new Date(b.requestedDate).getTime() - new Date(a.requestedDate).getTime()
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Add Report</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by Name, ID, or Phone"
        className="border-none shadow-md rounded-lg p-3 w-full mb-6 focus:ring-2 focus:ring-blue-200 outline-none"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Patient List */}
      {!selectedPatient && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedPatients.map((patient) => (
            <div
              key={patient.id}
              className="p-4 bg-white shadow-lg rounded-xl cursor-pointer hover:shadow-2xl transition duration-200"
              onClick={() => setSelectedPatient(patient)}
            >
              <p className="font-semibold text-lg mb-1">{patient.name}</p>
              <p className="text-sm text-gray-500">ID: {patient.id}</p>
              <p className="text-sm text-gray-500">Phone: {patient.phone}</p>
              <p className="text-sm text-gray-500">
                Date: {new Date(patient.requestedDate).toLocaleDateString()}
              </p>
            </div>
          ))}
          {sortedPatients.length === 0 && (
            <p className="text-gray-500 col-span-full">No patients found.</p>
          )}
        </div>
      )}

      {/* Patient Report Tabs */}
      {selectedPatient && (
        <div>
          <button
            className="mb-4 text-blue-300 hover:text-blue-500 transition"
            onClick={() => setSelectedPatient(null)}
          >
            ← Back to patient list
          </button>

          <h2 className="text-xl font-semibold mb-4">{selectedPatient.name} - Add Report</h2>

          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            {["prescription", "lab", "message"].map((tab) => {
              const isActive = activeTab === tab;
              const title =
                tab === "prescription"
                  ? "Upload Prescription"
                  : tab === "lab"
                  ? "Upload Lab Report"
                  : "Add Message";
              return (
                <button
                  key={tab}
                  className={`px-4 py-2 rounded-lg font-medium text-blue-300 hover:text-blue-500 transition ${
                    isActive ? "bg-blue-50 shadow-md" : "bg-blue-100/30"
                  }`}
                  onClick={() => setActiveTab(tab as "prescription" | "lab" | "message")}
                >
                  {title}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div>
            {activeTab === "prescription" && (
              <div className="p-4 bg-white shadow-lg rounded-xl">
                <p className="mb-2">Upload prescription for {selectedPatient.name}:</p>
                <input type="file" className="mt-2" />
              </div>
            )}
            {activeTab === "lab" && (
              <div className="p-4 bg-white shadow-lg rounded-xl">
                <p className="mb-2">Upload lab report for {selectedPatient.name}:</p>
                <input type="file" className="mt-2" />
              </div>
            )}
            {activeTab === "message" && (
              <div className="p-4 bg-white shadow-lg rounded-xl">
                <p className="mb-2">Add message for {selectedPatient.name}:</p>
                <textarea
                  className="w-full p-3 rounded-xl shadow-inner border-none outline-none resize-none focus:ring-2 focus:ring-blue-200"
                  rows={4}
                  placeholder="Type message here..."
                />
                <button className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition">
                  Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AddReportPage;
