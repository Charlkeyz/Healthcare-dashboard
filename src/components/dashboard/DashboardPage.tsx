"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/dashboard/Header";
import PatientList from "@/components/dashboard/PatientList";
import DiagnosisHistory from "@/components/dashboard/DiagnosisHistory";
import PatientProfile from "@/components/dashboard/PatientProfile";
import LabResults from "@/components/dashboard/LabResults";
import { usePatients } from "@/hooks/usePatients";
import { ErrorState, LoadingSpinner } from "@/components/utils/function";

const DashboardPage = () => {
  const { patients, loading, error } = usePatients();
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  // Auto-select Jessica Taylor (index 3) or first patient
  useEffect(() => {
    if (patients.length > 0 && !selectedPatient) {
      const jessica = patients.find((p) => p.name === "Jessica Taylor");
      setSelectedPatient(jessica || patients[0]);
    }
  }, [patients, selectedPatient]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} />;

  return (
    <>
      <div className="px-4 pt-5 pb-8">
        <div className="grid grid-cols-[280px_1fr_320px] gap-5 h-[calc(100vh-100px)]">
          <div className="overflow-hidden">
            <PatientList
              patients={patients}
              selectedPatient={selectedPatient}
              onSelectPatient={setSelectedPatient}
            />
          </div>

          <div className="overflow-y-auto no-scrollbar">
            {selectedPatient && (
              <DiagnosisHistory
                diagnosisHistory={selectedPatient.diagnosis_history}
                diagnosticList={selectedPatient.diagnostic_list}
              />
            )}
          </div>

          {/* Right Panel - Patient Profile & Lab Results */}
          <div className="overflow-y-auto no-scrollbar space-y-5">
            {selectedPatient && (
              <>
                <PatientProfile patient={selectedPatient} />
                <LabResults labResults={selectedPatient.lab_results} />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
