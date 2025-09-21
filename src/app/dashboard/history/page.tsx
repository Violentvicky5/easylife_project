"use client";

import { historyData, HistoryRecord } from "../dashboardData";

export default function HistoryPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-emerald-600 mb-4">History</h1>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
        {historyData.map((record: HistoryRecord) => (
          <div
            key={record.id}
            className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6"
          >
            <div className="flex-1">
              <p>
                <span className="font-semibold">Patient Name:</span>{" "}
                {record.patientName}
              </p>
              <p>
                <span className="font-semibold">Date:</span> {record.date}
              </p>
              <p>
                <span className="font-semibold">Time:</span> {record.time}
              </p>
              <p>
                <span className="font-semibold">Health Issue:</span>{" "}
                {record.healthIssue}
              </p>
              <p>
                <span className="font-semibold">Doctor:</span> {record.doctor}
              </p>
              <p>
                <span className="font-semibold">Department:</span>{" "}
                {record.department}
              </p>
            </div>

            <div className="flex gap-4 md:flex-col">
              {record.prescriptionFile ? (
                <a
                  href={record.prescriptionFile}
                  download
                  className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition text-center"
                >
                  Prescription
                </a>
              ) : (
                <span className="text-gray-400">No Prescription</span>
              )}
              {record.labReportFile ? (
                <a
                  href={record.labReportFile}
                  download
                  className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition text-center"
                >
                  Lab Report
                </a>
              ) : (
                <span className="text-gray-400">No Lab Report</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
