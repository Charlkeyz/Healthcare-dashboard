"use client";

import React from "react";
import BloodPressureChart from "./BloodPressureChart";
import VitalSigns from "./VitalSigns";
import DiagnosticList from "./DiagnosticList";

interface DiagnosisHistoryProps {
  diagnosisHistory: DiagnosisEntry[];
  diagnosticList: DiagnosticItem[];
}

const DiagnosisHistory = ({
  diagnosisHistory,
  diagnosticList,
}: DiagnosisHistoryProps) => {
  const latestDiagnosis = diagnosisHistory[0];

  if (!latestDiagnosis) {
    return (
      <div className="bg-white rounded-card p-6">
        <p className="text-tc-text-secondary">
          No diagnosis history available.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Diagnosis History Section */}
      <div id="diagnosis-history" className="bg-white rounded-card p-6">
        <h2 className="text-2xl font-extrabold text-tc-text-primary mb-5">
          Diagnosis History
        </h2>

        {/* Blood Pressure Chart */}
        <BloodPressureChart diagnosisHistory={diagnosisHistory} />

        {/* Vital Signs Cards */}
        <div className="mt-5">
          <VitalSigns latestDiagnosis={latestDiagnosis} />
        </div>
      </div>

      {/* Diagnostic List */}
      <DiagnosticList diagnosticList={diagnosticList} />
    </div>
  );
};

export default DiagnosisHistory;
