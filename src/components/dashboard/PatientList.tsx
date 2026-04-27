"use client";

import React, { useState } from "react";
import Image from "next/image";
import { IoSearchOutline } from "react-icons/io5";
import { BsThreeDots } from "react-icons/bs";

interface PatientListProps {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient) => void;
}

const PatientList = ({
  patients,
  selectedPatient,
  onSelectPatient,
}: PatientListProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div
      id="patient-list-panel"
      className="bg-white rounded-card h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-5 pb-4">
        <h2 className="text-2xl font-extrabold text-tc-text-primary">
          Patients
        </h2>
        <button
          id="search-patients-btn"
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
          <IoSearchOutline size={20} className="text-tc-text-primary" />
        </button>
      </div>

      {/* Patient List */}
      <div className="flex-1 overflow-y-auto patient-list-scroll px-2">
        {filteredPatients.map((patient, index) => {
          const isSelected = selectedPatient?.name === patient.name;
          return (
            <button
              key={`${patient.name}-${index}`}
              id={`patient-item-${index}`}
              onClick={() => onSelectPatient(patient)}
              className={`w-full flex items-center gap-3 px-3 py-3.5 rounded-xl transition-all duration-200 text-left group ${
                isSelected ? "bg-[#d8fcf7]" : "hover:bg-gray-50"
              }`}>
              <Image
                src={patient.profile_picture}
                alt={patient.name}
                width={44}
                height={44}
                className="rounded-full object-cover shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(patient.name)}`;
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-tc-text-primary truncate">
                  {patient.name}
                </p>
                <p className="text-xs text-tc-text-secondary mt-0.5">
                  {patient.gender}, {patient.age}
                </p>
              </div>
              <button
                className="p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}>
                <BsThreeDots size={18} className="text-tc-text-secondary" />
              </button>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PatientList;
