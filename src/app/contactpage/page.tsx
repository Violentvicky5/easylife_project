"use client";

import React, {ReactNode} from "react";

type SectionBoxProps = {
  title: string;
  color: "blue" | "emerald";
  children: ReactNode;
};

const SectionBox = ({ title, color, children }:SectionBoxProps) => {
  return (
    <div className="bg-white shadow-lg rounded-xl mb-8 overflow-hidden">
      <div
        className={`px-4 py-2 text-white font-semibold text-xl ${
          color === "blue" ? "bg-blue-500" : "bg-emerald-600"
        }`}
      >
        {title}
      </div>
      <div className="p-6 text-gray-700">{children}</div>
    </div>
  );
};

const Contact = () => {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-10 text-emerald-600">
        Contact Us
      </h1>

      {/* Hospital Info */}
      <SectionBox title="Hospital Info" color="blue">
        <p>
          <strong>Name:</strong> EverCare General Hospital
        </p>
        <p>
          <strong>Address:</strong> 42 Sunrise Avenue, Greenfield Medical Park,
          Sector 7, New York- 600017, USA.
        </p>
      </SectionBox>

      {/* Contact Numbers */}
      <SectionBox title="Contact Numbers" color="emerald">
        <ul className="list-disc ml-6 space-y-1">
          <li>Telephone (Main): +1 212 5555 1234</li>
          <li>Emergency Helpline: +1 212 99999 00000</li>
          <li>Toll-Free Number: 1800-200-5555</li>
          <li>Pharmacy: +1 212 5555 3456</li>
        </ul>
      </SectionBox>

      {/* Emails */}
      <SectionBox title="Emails" color="blue">
        <ul className="list-disc ml-6 space-y-1">
          <li>Official Hospital Mail: info@evercare-hospital.example</li>
          <li>Helpline Mail: helpline@evercare-hospital.example</li>
          <li>Grievance Mail: grievance@evercare-hospital.example</li>
          <li>Feedback Mail: feedback@evercare-hospital.example</li>
        </ul>
      </SectionBox>

      {/* Social Media */}
      <SectionBox title="Social Media & Website" color="emerald">
        <ul className="list-disc ml-6 space-y-1">
          <li>
            Instagram:{" "}
            <a
              href="https://instagram.com/evercarehospital"
              className="text-blue-500 underline"
            >
              instagram.com/evercarehospital
            </a>
          </li>
          <li>
            Facebook:{" "}
            <a
              href="https://facebook.com/evercarehospital"
              className="text-blue-500 underline"
            >
              facebook.com/evercarehospital
            </a>
          </li>
          <li>
            YouTube:{" "}
            <a
              href="https://youtube.com/@evercarehospital"
              className="text-blue-500 underline"
            >
              youtube.com/@evercarehospital
            </a>
          </li>
          <li>
            Official Website:{" "}
            <a
              href="http://www.evercare-hospital.example"
              className="text-blue-500 underline"
            >
              www.evercare-hospital.example
            </a>
          </li>
        </ul>
      </SectionBox>

      {/* Departments */}
      <SectionBox title="Departments Available" color="blue">
        <ul className="list-disc ml-6 space-y-1">
          <li>General Medicine</li>
          <li>Cardiology</li>
          <li>Pediatrics</li>
          <li>Orthopedics</li>
          <li>Radiology</li>
          <li>Emergency / Trauma Care</li>
        </ul>
      </SectionBox>

      {/* Hospital Timings */}
      <SectionBox title="Hospital Timings" color="emerald">
        <ul className="list-disc ml-6 space-y-1">
          <li>OPD: Mon–Sat 08:00 AM – 05:00 PM</li>
          <li>Emergency: 24/7</li>
          <li>Pharmacy: 24/7</li>
        </ul>
      </SectionBox>

      {/* Services */}
      <SectionBox title="Services Available" color="blue">
        <ul className="list-disc ml-6 space-y-1">
          <li>Outpatient Consultations</li>
          <li>Inpatient Care</li>
          <li>Emergency & Trauma Services</li>
          <li>Diagnostic Services (X-Ray, CT, MRI, Lab Tests)</li>
          <li>Day Surgeries</li>
          <li>Teleconsultation</li>
        </ul>
      </SectionBox>

      {/* FAQ */}
      <SectionBox title="FAQ" color="emerald">
        <div className="mb-4">
          <p className="font-semibold">Q1: How can I book an appointment?</p>
          <p>
            A: You can call our appointment desk at +91 44 5555 5678 or use the
            online booking option on our website.
          </p>
        </div>
        <div className="mb-4">
          <p className="font-semibold">Q2: Do you accept walk-in patients?</p>
          <p>
            A: Yes, walk-ins are accepted for emergencies and certain OPD slots.
          </p>
        </div>
        <div className="mb-4">
          <p className="font-semibold">
            Q3: What payment methods are available?
          </p>
          <p>
            A: We accept cash, debit/credit cards, UPI, and major insurance
            providers.
          </p>
        </div>
        <div className="mb-4">
          <p className="font-semibold">
            Q4: Is there parking available at the hospital?
          </p>
          <p>A: Yes, free parking is available for patients and visitors.</p>
        </div>
      </SectionBox>
    </div>
  );
};

export default Contact;
