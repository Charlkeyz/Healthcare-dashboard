"use client";

import React, { useState } from "react";
import Image from "next/image";
import { IoSearchOutline, IoClose } from "react-icons/io5"; // Imported IoClose
import { BsThreeDots } from "react-icons/bs";
import Picture from "../picture/Index";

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
  const [isSearchOpen, setIsSearchOpen] = useState(false); // New state for input visibility

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const toggleSearch = () => {
    // Clear the search term if we are closing the search bar
    if (isSearchOpen) {
      setSearchTerm("");
    }
    setIsSearchOpen(!isSearchOpen);
  };

  return (
    <div
      id="patient-list-panel"
      className="bg-white rounded-card h-full flex flex-col">
      {/* Header Area */}
      <div className="flex flex-col p-5 pb-4 gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-tc-text-primary">
            Patients
          </h2>
          <button
            id="search-patients-btn"
            onClick={toggleSearch}
            className={`p-2 rounded-lg transition-colors ${
              isSearchOpen ? "bg-gray-100" : "hover:bg-gray-50"
            }`}>
            {isSearchOpen ?
              <IoClose size={20} className="text-tc-text-primary" />
            : <IoSearchOutline size={20} className="text-tc-text-primary" />}
          </button>
        </div>

        {/* Search Input (Conditionally Rendered) */}
        {isSearchOpen && (
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-transparent focus:ring-2 focus:ring-[#d8fcf7] transition-all"
          />
        )}
      </div>

      {/* Patient List */}
      <div className="flex-1 overflow-y-auto patient-list-scroll px-2">
        {filteredPatients.length > 0 ?
          filteredPatients.map((patient, index) => {
            const isSelected = selectedPatient?.name === patient.name;
            return (
              <button
                key={`${patient.name}-${index}`}
                id={`patient-item-${index}`}
                onClick={() => onSelectPatient(patient)}
                className={`w-full flex items-center gap-3 px-3 py-3.5 rounded-xl transition-all duration-200 text-left group ${
                  isSelected ? "bg-[#d8fcf7]" : "hover:bg-gray-50"
                }`}>
                <Picture
                  src={patient.profile_picture}
                  alt={patient.name}
                  className="rounded-full object-cover shrink-0 size-10"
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
          })
        : <div className="text-center text-sm text-tc-text-secondary mt-5">
            No patients found.
          </div>
        }
      </div>
    </div>
  );
};

export default PatientList;
