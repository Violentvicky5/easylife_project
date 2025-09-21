import React from "react";

const About = () => {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-12 text-emerald-500">
        About easyLife
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-between mb-16">
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4">Founder</h2>
          <p className="text-gray-700">
            EasyLife was founded by Vignesh Ravichandran, who observed the daily
            struggles of patients spending long hours waiting for appointments
            and hospital staff managing records manually. He wanted to create a
            platform that could simplify hospital workflows while making
            healthcare more accessible and organized for everyone.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
          <img
            src="/images/founder.jpg"
            alt="Founder"
            className="w-50 h-50 rounded-full "
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row-reverse items-center justify-between mb-16">
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4">Purpose</h2>
          <p className="text-gray-700">
            The platform addresses common hospital challenges such as
            appointment mismanagement, delayed medical records, and
            communication gaps. easyLife allows patients to book, reschedule, or
            cancel appointments online, while doctors and staff can manage
            patient data efficiently, reducing errors and saving time.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
          <img
            src="/images/purpose.jpg"
            alt="Purpose"
            className="w-50 h-50 rounded-full "
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between mb-16">
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4">Vision</h2>
          <p className="text-gray-700">
            Our mission is to make healthcare accessible, organized, and
            reliable. We aim to reduce waiting times, improve record accuracy,
            and empower patients and staff to interact with the hospital
            seamlessly. easyLife envisions a system where healthcare is simple,
            efficient, and user-friendly for everyone.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
          <img
            src="/images/vision.jpg"
            alt="Vision"
            className="w-50 h-50 rounded-full "
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row-reverse items-center justify-between mb-16">
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4">Benefits</h2>
          <p className="text-gray-700">
            Patients can manage appointments, track medical history, and receive
            timely reminders. Doctors and staff can monitor patient information
            and workflow efficiently. Everything is centralized, secure, and
            user-friendly, making healthcare faster, more organized, and less
            stressful for everyone.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
          <img
            src="/images/benefits.jpg"
            alt="Benefits"
            className="w-50 h-50 rounded-full "
          />
        </div>
      </div>

      <div className="text-center mt-12">
        <h2 className="text-3xl font-bold mb-4 text-emerald-600">
          Keep Life Simple and Easy
        </h2>
        <p className="text-gray-700 text-lg italic">
          Inspired by the principle: “Care for yourself, serve others.” easyLife
          strives to make healthcare simple, efficient, and accessible for all.
        </p>
        <img
          src="/images/helpothers.jpg"
          alt="Tagline"
          className="w-50 h-50 rounded-full mx-auto mt-6  "
        />
      </div>
    </div>
  );
};

export default About;
