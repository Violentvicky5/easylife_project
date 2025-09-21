"use client";

import React, { useState } from "react";
import { nanoid } from "nanoid";
import { Patient, patients as initialPatients, FamilyMember } from "../data";

//Collapsible Section 
function CollapsibleSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left bg-blue-500 text-white font-semibold px-4 py-2 rounded shadow hover:bg-blue-600 transition"
      >
        {title}
      </button>
      {isOpen && <div className="mt-3">{children}</div>}
    </div>
  );
}

//  Patient Management Page
export default function PatientManagementPage() {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);

  // state for date filtering
  const [filterDate, setFilterDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );

  const [viewAll, setViewAll] = useState(false); // for visiting patients
  const [newPatient, setNewPatient] = useState<Partial<Patient>>({
    family: [
      { id: nanoid(), relation: "", name: "" },
      { id: nanoid(), relation: "", name: "" },
    ],
  });



  // Helper Functions
  const updatePatientStatus = (
    id: string,
    status: Patient["status"],
    visitDate?: string
  ) => {
    setPatients((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status, visitDate: visitDate || p.requestedDate }
          : p
      )
    );
  };

  const handleReschedule = (id: string, newDate: string) => {
    setPatients((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: "Rescheduled", visitDate: newDate } : p
      )
    );
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    index?: number,
    field?: "relation" | "name"
  ) => {
    const { name, value } = e.target;
    if (name.startsWith("family") && index !== undefined && field) {
      const updatedFamily = [...(newPatient.family || [])];
      updatedFamily[index][field] = value;
      setNewPatient({ ...newPatient, family: updatedFamily });
    } else {
      setNewPatient({ ...newPatient, [name]: value });
    }
  };

  const handleAddPatient = () => {
    if (
      !newPatient.name ||
      !newPatient.address ||
      !newPatient.phone ||
      !newPatient.email ||
      !newPatient.healthIssue ||
      !newPatient.dept ||
      !newPatient.doctorName ||
      !newPatient.family?.[0]?.name ||
      !newPatient.family?.[1]?.name ||
      !newPatient.requestedDate
    ) {
      alert(
        "Please fill all required fields including 2 family members and requested date."
      );
      return;
    }

    const patient: Patient = {
      ...(newPatient as Patient),
      id: nanoid(),
      status: "Pending",
    };

    setPatients((prev) => [patient, ...prev]);
    setNewPatient({
      family: [
        { id: nanoid(), relation: "", name: "" },
        { id: nanoid(), relation: "", name: "" },
      ],
    });
  };

  //  Filter Lists 
  const pendingPatients = patients.filter((p) => p.status === "Pending");
  const rejectedPatients = patients.filter((p) => p.status === "Rejected");
  const rescheduledPatients = patients.filter(
    (p) => p.status === "Rescheduled"
  );

  const visitingPatients = patients
    .filter((p) => p.status === "Approved")
    .filter(
      (p) => viewAll || p.visitDate === new Date().toISOString().split("T")[0]
    )
    .sort((a, b) => (a.visitDate! > b.visitDate! ? 1 : -1));

  // Render
  return (
    <div className="space-y-6">

      <div className="flex items-center gap-4 mb-4">
        <label className="font-semibold flex items-center gap-2">
          Filter by Date:
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="p-2 rounded shadow"
            disabled={viewAll}
          />
        </label>
        <button
          onClick={() => setViewAll(!viewAll)}
          className="px-3 py-1 bg-blue-500 text-white rounded shadow hover:bg-blue-600"
        >
          {viewAll ? "Filter by Date" : "View All"}
        </button>
      </div>

      <CollapsibleSection title="Patients Waiting for Approval">
        {pendingPatients.length === 0 ? (
          <p className="text-gray-500">No pending patients.</p>
        ) : (
          pendingPatients.map((p) => (
            <PatientCard
              key={p.id}
              patient={p}
              onAccept={(id) => updatePatientStatus(id, "Approved")}
              onReject={(id) => updatePatientStatus(id, "Rejected")}
              onReschedule={handleReschedule}
            />
          ))
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Rejected Patients">
        {rejectedPatients.length === 0 ? (
          <p className="text-gray-500">No rejected patients.</p>
        ) : (
          rejectedPatients.map((p) => (
            <PatientCard
              key={p.id}
              patient={p}
              onAccept={(id) => updatePatientStatus(id, "Approved")}
              onReschedule={handleReschedule}
            />
          ))
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Rescheduled Patients">
        {rescheduledPatients.length === 0 ? (
          <p className="text-gray-500">No rescheduled patients.</p>
        ) : (
          rescheduledPatients.map((p) => (
            <PatientCard
              key={p.id}
              patient={p}
              onAccept={(id) => updatePatientStatus(id, "Approved")}
              onReject={(id) => updatePatientStatus(id, "Rejected")}
              onReschedule={handleReschedule}
            />
          ))
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Visiting Patients">
        {visitingPatients.length === 0 ? (
          <p className="text-gray-500">No patients visiting.</p>
        ) : (
          visitingPatients.map((p) => (
            <PatientCard
              key={p.id}
              patient={p}
              onReschedule={handleReschedule}
              showRescheduleOnly
            />
          ))
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Add New Patient">
        <AddPatientForm
          newPatient={newPatient}
          onInputChange={handleInputChange}
          onAdd={handleAddPatient}
        />
      </CollapsibleSection>
    </div>
  );
}

// Patient Card Component 
interface PatientCardProps {
  patient: Patient;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  onReschedule?: (id: string, newDate: string) => void;
  showRescheduleOnly?: boolean;
}

const PatientCard: React.FC<PatientCardProps> = ({
  patient,
  onAccept,
  onReject,
  onReschedule,
  showRescheduleOnly = false,
}) => {
  return (
    <div className="bg-white p-4 rounded shadow flex justify-between items-center mb-3">
      <div>
        <p className="font-semibold">{patient.name}</p>
        <p className="text-gray-600">
          {patient.healthIssue} - {patient.dept} ({patient.doctorName})
        </p>
        <p className="text-gray-500 text-sm">
          Visit: {patient.visitDate || patient.requestedDate}
        </p>
      </div>
      <div className="flex gap-2">
        {!showRescheduleOnly && (
          <>
            {onAccept && (
              <button
                className="px-3 py-1 bg-emerald-500 text-white rounded shadow hover:bg-emerald-600"
                onClick={() => onAccept(patient.id)}
              >
                Accept
              </button>
            )}
            {onReject && (
              <button
                className="px-3 py-1 bg-red-500 text-white rounded shadow hover:bg-red-600"
                onClick={() => onReject(patient.id)}
              >
                Reject
              </button>
            )}
          </>
        )}
        {onReschedule && (
          <button
            className="px-3 py-1 bg-yellow-500 text-white rounded shadow hover:bg-yellow-600"
            onClick={() => {
              const newDate = prompt("Enter new visit date (YYYY-MM-DD):");
              if (newDate) onReschedule(patient.id, newDate);
            }}
          >
            Reschedule
          </button>
        )}
      </div>
    </div>
  );
};

// Add Patient Form 
interface AddPatientFormProps {
  newPatient: Partial<Patient>;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    index?: number,
    field?: "relation" | "name"
  ) => void;
  onAdd: () => void;
}

const AddPatientForm: React.FC<AddPatientFormProps> = ({
  newPatient,
  onInputChange,
  onAdd,
}) => (
  <div className="bg-white p-4 rounded shadow space-y-3">
    <input
      type="text"
      name="name"
      placeholder="Patient Name"
      value={newPatient.name || ""}
      onChange={onInputChange}
      className="w-full p-2 rounded border"
    />
    <input
      type="text"
      name="address"
      placeholder="Address"
      value={newPatient.address || ""}
      onChange={onInputChange}
      className="w-full p-2 rounded border"
    />
    <input
      type="text"
      name="phone"
      placeholder="Phone"
      value={newPatient.phone || ""}
      onChange={onInputChange}
      className="w-full p-2 rounded border"
    />
    <input
      type="email"
      name="email"
      placeholder="Email"
      value={newPatient.email || ""}
      onChange={onInputChange}
      className="w-full p-2 rounded border"
    />
    <input
      type="text"
      name="healthIssue"
      placeholder="Health Issue"
      value={newPatient.healthIssue || ""}
      onChange={onInputChange}
      className="w-full p-2 rounded border"
    />
    <input
      type="text"
      name="dept"
      placeholder="Department"
      value={newPatient.dept || ""}
      onChange={onInputChange}
      className="w-full p-2 rounded border"
    />
    <input
      type="text"
      name="doctorName"
      placeholder="Doctor Name"
      value={newPatient.doctorName || ""}
      onChange={onInputChange}
      className="w-full p-2 rounded border"
    />
    <input
      type="date"
      name="requestedDate"
      value={newPatient.requestedDate || ""}
      onChange={onInputChange}
      className="w-full p-2 rounded border"
    />

    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Family Member 1 Name"
        value={newPatient.family?.[0]?.name || ""}
        onChange={(e) => onInputChange(e, 0, "name")}
        className="w-full p-2 rounded border"
      />
      <input
        type="text"
        placeholder="Family Member 1 Relation"
        value={newPatient.family?.[0]?.relation || ""}
        onChange={(e) => onInputChange(e, 0, "relation")}
        className="w-full p-2 rounded border"
      />
    </div>
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Family Member 2 Name"
        value={newPatient.family?.[1]?.name || ""}
        onChange={(e) => onInputChange(e, 1, "name")}
        className="w-full p-2 rounded border"
      />
      <input
        type="text"
        placeholder="Family Member 2 Relation"
        value={newPatient.family?.[1]?.relation || ""}
        onChange={(e) => onInputChange(e, 1, "relation")}
        className="w-full p-2 rounded border"
      />
    </div>

    <button
      onClick={onAdd}
      className="px-4 py-2 bg-emerald-500 text-white rounded shadow hover:bg-emerald-600"
    >
      Add Patient
    </button>
  </div>
);
