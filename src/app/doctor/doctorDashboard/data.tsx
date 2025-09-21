import { nanoid } from "nanoid";

// Mock doctor
export const mockDoctor = { id: nanoid(), name: "Dr. Vicky" };

// Sidebar links
export const doctorNavbarLinks = [
  { id: nanoid(), title: "Overview", href: "/doctor/doctorDashboard/general" },
  { id: nanoid(), title: "Patient Management", href: "/doctor/doctorDashboard/patients" },
  { id: nanoid(), title: "Add Report", href: "/doctor/doctorDashboard/report" },
  { id: nanoid(), title: "Profile Settings", href: "/doctor/doctorDashboard/profileSetting" },
  { id: nanoid(), title: "Log Out", href: "/" },
];

// Summary cards for overview
export const doctorSummaryCards = [
  {
    id: nanoid(),
    title: "Total Patients",
    value: 120,
    color: "bg-blue-100",
    textColor: "text-blue-800",
  },
  {
    id: nanoid(),
    title: "Upcoming Appointments",
    value: 8,
    color: "bg-green-100",
    textColor: "text-green-800",
  },
  {
    id: nanoid(),
    title: "Pending Reports",
    value: 3,
    color: "bg-yellow-100",
    textColor: "text-yellow-800",
  },
];

// Interfaces + appointments
export interface DoctorAppointment {
  id: string;
  patientName: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}

export const doctorAppointments: DoctorAppointment[] = [
  {
    id: nanoid(),
    patientName: "John Doe",
    date: "2025-09-21",
    time: "10:00 AM",
    status: "Scheduled",
  },
  {
    id: nanoid(),
    patientName: "Jane Smith",
    date: "2025-09-22",
    time: "11:00 AM",
    status: "Scheduled",
  },
  {
    id: nanoid(),
    patientName: "Ravi Kumar",
    date: "2025-09-23",
    time: "02:00 PM",
    status: "Cancelled",
  },
];


//patients section


export interface FamilyMember {
  id: string;
  relation: string;
  name: string;
}

export type PatientStatus = "Pending" | "Approved" | "Rejected" | "Rescheduled";

export interface Patient {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  healthIssue: string;
  dept: string;
  doctorName: string;
  requestedDate: string; // date patient requested
  visitDate?: string; // confirmed or rescheduled visit date
  status: PatientStatus;
  family: FamilyMember[];
}

// Initial Patients 
export const patients: Patient[] = [
  {
    id: nanoid(),
    name: "Vicky Violent",
    address: "123 Main Street, Chennai",
    phone: "+91 9876543210",
    email: "vicky@gmail.com",
    healthIssue: "Chest Pain",
    dept: "Cardiology",
    doctorName: "Dr. Vicky",
    requestedDate: "2025-09-21",
    visitDate: "2025-09-21",
    status: "Approved",
    family: [
      { id: nanoid(), relation: "Father", name: "Ravichandran" },
      { id: nanoid(), relation: "Mother", name: "Lakshmi" },
    ],
  },
  {
    id: nanoid(),
    name: "Aishwarya Raj",
    address: "45 1st Avenue, Chennai",
    phone: "+91 9123456789",
    email: "aishwarya@gmail.com",
    healthIssue: "Migraine",
    dept: "Neurology",
    doctorName: "Dr. Karthi",
    requestedDate: "2025-09-22",
    status: "Pending",
    family: [
      { id: nanoid(), relation: "Father", name: "Raj" },
      { id: nanoid(), relation: "Mother", name: "Latha" },
    ],
  },
  {
    id: nanoid(),
    name: "Kavya Sharma",
    address: "78 Park Street, Chennai",
    phone: "+91 9876501234",
    email: "kavya@gmail.com",
    healthIssue: "Ear Infection",
    dept: "ENT",
    doctorName: "Dr. Dhivya",
    requestedDate: "2025-09-20",
    visitDate: "2025-09-23",
    status: "Rescheduled",
    family: [
      { id: nanoid(), relation: "Father", name: "Sharma" },
      { id: nanoid(), relation: "Mother", name: "Geeta" },
    ],
  },
  {
    id: nanoid(),
    name: "Ramesh Kumar",
    address: "12 2nd Street, Chennai",
    phone: "+91 9988776655",
    email: "ramesh@gmail.com",
    healthIssue: "Back Pain",
    dept: "Orthopedics",
    doctorName: "Dr. Dhanviga",
    requestedDate: "2025-09-18",
    status: "Rejected",
    family: [
      { id: nanoid(), relation: "Father", name: "Kumar" },
      { id: nanoid(), relation: "Mother", name: "Saroja" },
    ],
  },
];

//report section

export interface PatientReport {
  id: string;
  patientId: string; // link to existing patient id
  patientName: string;
  date: string; // report creation date
  prescription?: string; // optional file name or URL
  labReport?: string; // optional file name or URL
  messages: string[]; // messages from doctor
}

// Mock report data (initially empty for new reports)
export const reportList: PatientReport[] = [
  // Example (you can prefill some reports if needed)
  {
    id: nanoid(),
    patientId: "replace-with-patient-id",
    patientName: "Vicky Violent",
    date: "2025-09-21",
    prescription: "",
    labReport: "",
    messages: ["Initial checkup message"],
  },
];

