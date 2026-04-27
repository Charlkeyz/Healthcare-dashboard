"use client";

import React from "react";
import Image from "next/image";
import {
  IoCalendarOutline,
  IoCallOutline,
  IoShieldCheckmarkOutline,
} from "react-icons/io5";
import { BsGenderFemale, BsGenderMale } from "react-icons/bs";
import { MdOutlinePhoneCallback } from "react-icons/md";

interface PatientProfileProps {
  patient: Patient;
}

const formatDateOfBirth = (dob: string): string => {
  try {
    const date = new Date(dob);
    if (isNaN(date.getTime())) return dob;
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dob;
  }
};

const PatientProfile = ({ patient }: PatientProfileProps) => {
  const infoItems = [
    {
      icon: IoCalendarOutline,
      label: "Date Of Birth",
      value: formatDateOfBirth(patient.date_of_birth),
    },
    {
      icon: patient.gender === "Female" ? BsGenderFemale : BsGenderMale,
      label: "Gender",
      value: patient.gender,
    },
    {
      icon: IoCallOutline,
      label: "Contact Info.",
      value: patient.phone_number,
    },
    {
      icon: MdOutlinePhoneCallback,
      label: "Emergency Contacts",
      value: patient.emergency_contact,
    },
    {
      icon: IoShieldCheckmarkOutline,
      label: "Insurance Provider",
      value: patient.insurance_type,
    },
  ];

  return (
    <div id="patient-profile" className="bg-white rounded-card p-6">
      {/* Profile Picture & Name */}
      <div className="flex flex-col items-center mb-6">
        <Image
          src={patient.profile_picture}
          alt={patient.name}
          width={160}
          height={160}
          className="rounded-full object-cover mb-4"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(patient.name)}`;
          }}
        />
        <h2 className="text-2xl font-extrabold text-tc-text-primary text-center">
          {patient.name}
        </h2>
      </div>

      {/* Info Items */}
      <div className="space-y-5">
        {infoItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-tc-bg flex items-center justify-center shrink-0">
                <Icon size={18} className="text-tc-text-primary" />
              </div>
              <div>
                <p className="text-xs text-tc-text-secondary">{item.label}</p>
                <p className="text-sm font-bold text-tc-text-primary">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Show All Button */}
      <div className="mt-6 flex justify-center">
        <button
          id="show-all-info-btn"
          className="bg-tc-primary hover:bg-tc-primary-dark text-tc-text-primary font-bold py-2.5 px-8 rounded-full text-sm transition-colors duration-200">
          Show All Information
        </button>
      </div>
    </div>
  );
};

export default PatientProfile;
