"use client";

import React from "react";

import { IoCaretDown, IoCaretUp } from "react-icons/io5";
import {
  FaceIcon,
  HeartBeatIcon,
  HeartIcon,
  HeartSmileIcon,
  LungsIcon,
  TemperatureIcon,
} from "../utils/svgIcons";
import { heart, lungs, temperature } from "../../../public";
import Picture from "../picture/Index";

interface VitalSignsProps {
  latestDiagnosis: DiagnosisEntry;
}

const VitalSigns = ({ latestDiagnosis }: VitalSignsProps) => {
  const vitals = [
    {
      id: "respiratory-rate",
      label: "Respiratory Rate",
      value: `${latestDiagnosis.respiratory_rate.value} bpm`,
      level: latestDiagnosis.respiratory_rate.levels,
      bgColor: "#e0f3fa",
      icon: lungs,
    },
    {
      id: "temperature",
      label: "Temperature",
      value: `${latestDiagnosis.temperature.value}°F`,
      level: latestDiagnosis.temperature.levels,
      bgColor: "#ffe6e9",
      icon: temperature,
    },
    {
      id: "heart-rate",
      label: "Heart Rate",
      value: `${latestDiagnosis.heart_rate.value} bpm`,
      level: latestDiagnosis.heart_rate.levels,
      bgColor: "#ffe6e9",
      icon: heart,
    },
  ];

  const getLevelIcon = (level: string) => {
    if (level === "Higher than Average") {
      return <IoCaretUp size={12} className="text-tc-text-primary" />;
    }
    if (level === "Lower than Average") {
      return <IoCaretDown size={12} className="text-tc-text-primary" />;
    }
    return null;
  };

  return (
    <div className="grid grid-cols-3 gap-5">
      {vitals.map((vital) => (
        <div
          key={vital.id}
          id={`vital-${vital.id}`}
          className="rounded-card p-4 flex flex-col items-start"
          style={{ backgroundColor: vital.bgColor }}>
          <Picture
            src={vital.icon}
            alt={vital.label}
            className="size-20 mb-4"
          />
          <p className="text-sm font-medium text-tc-text-primary mb-1">
            {vital.label}
          </p>
          <p className="text-[26px] font-extrabold text-tc-text-primary leading-tight mb-2">
            {vital.value}
          </p>
          <div className="flex items-center gap-1">
            {getLevelIcon(vital.level)}
            <span className="text-xs text-tc-text-secondary">
              {vital.level}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VitalSigns;
