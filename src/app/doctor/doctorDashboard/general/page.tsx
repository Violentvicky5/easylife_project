"use client";

import { mockDoctor, doctorSummaryCards, doctorAppointments } from "../data";

export default function DoctorOverview() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome, {mockDoctor.name}!
      </h1>
      <p className="text-gray-600">Here’s a quick snapshot of your activities.</p>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {doctorSummaryCards.map((card) => (
          <div
            key={card.id}
            className={`${card.color} ${card.textColor} p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1`}
          >
            <h2 className="font-bold text-lg">{card.title}</h2>
            <p className="text-2xl mt-2">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Upcoming appointments */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Upcoming Appointments</h2>
        <ul className="space-y-2">
          {doctorAppointments.map((appt) => (
            <li
              key={appt.id}
              className="bg-white border-l-4 border-blue-500 p-4 rounded shadow hover:bg-blue-50 transition"
            >
              {appt.patientName} - {appt.date} at {appt.time} ({appt.status})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
