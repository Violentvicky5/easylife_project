import { nanoid } from "nanoid";

// Mock user
export const mockUser = { id: nanoid(), name: "Vicky" };

// Navbar links for left dashboard sidebar
export const navbarLinks = [
  { id: nanoid(), title: "Overview", href: "/dashboard" },
  { id: nanoid(), title: "Appointments", href: "/dashboard/appointments" },
  { id: nanoid(), title: "Book Appointment", href: "/dashboard/book" },
  { id: nanoid(), title: "Profile", href: "/dashboard/profile" },
  { id: nanoid(), title: "History", href: "/dashboard/history" },
  { id: nanoid(), title: "LogOut", href: "/" },

];

// cards for overview
export const summaryCards = [
  {
    id: nanoid(),
    title: "Upcoming Appointments",
    value: 2,
    color: "bg-blue-100",
    textColor: "text-blue-800",
  },
  {
    id: nanoid(),
    title: "Profile Status",
    value: "Complete",
    color: "bg-green-100",
    textColor: "text-green-800",
  },
  {
    id: nanoid(),
    title: "Book Appointment",
    value: "→",
    color: "bg-yellow-100",
    textColor: "text-yellow-800",
  },
];

// appointments data
export const upcomingAppointments = [
  { id: nanoid(), date: "2025-09-21", time: "10:00 AM", doctor: "Dr. Smith" },
  { id: nanoid(), date: "2025-09-23", time: "2:00 PM", doctor: "Dr. Lee" },
];

export interface Department {
  id: string;
  name: string;
}

export interface Doctor {
  id: string;
  name: string;
  dept: string;
  availableTimes: string[];
}

export interface TimeSlot {
  id: string;
  time: string;
}

export interface User {
  name: string;
  address: string;
  phone: string;
  email: string;
}

export const departments: Department[] = [
  { id: nanoid(), name: "Cardiology" },
  { id: nanoid(), name: "Neurology" },
  { id: nanoid(), name: "ENT" },
  { id: nanoid(), name: "Orthopedics" },
];

export const doctors: Doctor[] = [
  {
    id: nanoid(),
    name: "Dr. kiran",
    dept: "Cardiology",
    availableTimes: ["09:00 AM", "11:00 AM", "02:00 PM"],
  },
  {
    id: nanoid(),
    name: "Dr. karthi",
    dept: "Neurology",
    availableTimes: ["10:00 AM", "01:00 PM", "03:00 PM"],
  },
  {
    id: nanoid(),
    name: "Dr. dhivya",
    dept: "ENT",
    availableTimes: ["09:30 AM", "12:00 PM", "04:00 PM"],
  },
  {
    id: nanoid(),
    name: "Dr. dhanviga",
    dept: "Orthopedics",
    availableTimes: ["10:00 AM", "01:00 PM", "03:00 PM"],
  },
];

export const timeSlots: TimeSlot[] = [
  { id: nanoid(), time: "09:00 AM" },
  { id: nanoid(), time: "10:00 AM" },
  { id: nanoid(), time: "11:00 AM" },
  { id: nanoid(), time: "02:00 PM" },
  { id: nanoid(), time: "03:00 PM" },
];

export const fakeUser: User = {
  name: "vignesh ravichandran",
  address: "123 Main Street",
  phone: "+91 9876543210",
  email: "violentvicky@gmail.com",
};

//profile data

export interface FamilyMember {
  id: string;
  relation: string;
  name: string;
}

export interface Phone {
  id: string;
  number: string;
}

export interface ProfileUser {
  name: string;
  address: string;
  phones: Phone[];
  email: string;
  family: FamilyMember[];
  profilePic: string;
}

// Initial profile data with stable IDs
export const profileUser: ProfileUser = {
  name: "Vignesh Ravichandran",
  address: "123 Main Street, Chennai",
  phones: [
    { id: "phone1", number: "+91 9876543210" },
    { id: "phone2", number: "+91 9123456789" },
  ],
  email: "violentvicky@gmail.com",
  family: [
    { id: "family1", relation: "Father", name: "Ravichandran" },
    { id: "family2", relation: "Mother", name: "Lakshmi" },
  ],
  profilePic: "/images/founder.jpg", // Note: remove "public/"
};

//history section

// Interface for a past appointment
export interface HistoryRecord {
  id: string;
  patientName: string;
  date: string;
  time: string;
  healthIssue: string;
  doctor: string;
  department: string;
  prescriptionFile?: string; // URL or path
  labReportFile?: string; // URL or path
}

// Mock history data
export const historyData: HistoryRecord[] = [
  {
    id: nanoid(),
    patientName: "Vignesh Ravichandran",
    date: "2025-09-01",
    time: "10:00 AM",
    healthIssue: "Chest Pain",
    doctor: "Dr. kiran",
    department: "Cardiology",
    prescriptionFile: "/files/prescription1.pdf",
    labReportFile: "/files/labreport1.pdf",
  },
  {
    id: nanoid(),
    patientName: "Vignesh Ravichandran",
    date: "2025-08-25",
    time: "11:30 AM",
    healthIssue: "Headache",
    doctor: "Dr. karthi",
    department: "Neurology",
    prescriptionFile: "/files/prescription2.pdf",
    labReportFile: "/files/labreport2.pdf",
  },
  {
    id: nanoid(),
    patientName: "Vignesh Ravichandran",
    date: "2025-08-10",
    time: "09:00 AM",
    healthIssue: "Ear Infection",
    doctor: "Dr. Dhivya",
    department: "ENT",
    prescriptionFile: "/files/prescription3.pdf",
    labReportFile: "/files/labreport3.pdf",
  },
];

//appointment status section



export interface Appointment {
  id: string;
  patientName: string;
  date: string;       // YYYY-MM-DD
  time: string;       // HH:MM AM/PM
  doctor: string;
  dept: string;
  status: "Scheduled" | "Rescheduled" | "Rejected";
  rescheduleNote?: string; // optional, only if status is Rescheduled
}

export const appointments: Appointment[] = [
  {
    id: nanoid(),
    patientName: "Vignesh Ravichandran",
    date: "2025-09-25",
    time: "10:00 AM",
    doctor: "Dr. Kiran",
    dept: "Cardiology",
    status: "Scheduled",
  },
  {
    id: nanoid(),
    patientName: "Vignesh Ravichandran",
    date: "2025-09-27",
    time: "11:30 AM",
    doctor: "Dr. Karthi",
    dept: "Neurology",
    status: "Rescheduled",
    rescheduleNote: "Doctor unavailable at the original time, rescheduled to 11:30 AM",
  },
  {
    id: nanoid(),
    patientName: "Vignesh Ravichandran",
    date: "2025-09-28",
    time: "02:00 PM",
    doctor: "Dr. Dhivya",
    dept: "ENT",
    status: "Rejected",
  },
];

