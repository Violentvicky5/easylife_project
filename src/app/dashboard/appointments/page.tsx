"use client";

import { appointments } from "../dashboardData";

export default function AppointmentsPage() {
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-6">
      <h1 className="text-3xl font-bold text-emerald-600">Appointments</h1>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {appointments.map((appt) => (
          <div
            key={appt.id}
            className="bg-white p-6 rounded-2xl shadow-xl border-l-4
              border-green-500 hover:shadow-2xl transition"
          >
            <h2 className="text-xl font-semibold">{appt.patientName}</h2>
            <p className="text-gray-600 mt-1">{appt.dept}</p>
            <div className="mt-3 space-y-1">
              <p>
                <span className="font-semibold">Date:</span> {appt.date}
              </p>
              <p>
                <span className="font-semibold">Time:</span> {appt.time}
              </p>
              <p>
                <span className="font-semibold">Doctor:</span> {appt.doctor}
              </p>
            </div>
            <div className="mt-4">
              <span
                className={`px-3 py-1 rounded-full text-white font-semibold ${
                  appt.status === "Scheduled"
                    ? "bg-green-500"
                    : appt.status === "Rescheduled"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              >
                {appt.status}
              </span>
              {appt.status === "Rescheduled" && appt.rescheduleNote && (
                <p className="text-sm text-gray-600 mt-2">{appt.rescheduleNote}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
