"use client";

import React, { useState, useMemo, useCallback, useRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { IoChevronDown, IoCaretUp, IoCaretDown } from "react-icons/io5";

interface BloodPressureChartProps {
  diagnosisHistory: DiagnosisEntry[];
}

const TIME_RANGES = [
  { label: "Last 3 months", value: 3 },
  { label: "Last 6 months", value: 6 },
  { label: "Last 12 months", value: 12 },
];

const CHART_COLORS = {
  systolic: "#E66FD2",
  diastolic: "#8C6FE6",
  gridLine: "#CBC8D4",
  axisLabel: "#939393",
  tooltipBg: "#072635",
} as const;

const BloodPressureChart = ({ diagnosisHistory }: BloodPressureChartProps) => {
  const [timeRange, setTimeRange] = useState(6);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prepare chart data — last N months, reversed for chronological order
  const chartData = useMemo(
    () => diagnosisHistory.slice(0, timeRange).reverse(),
    [diagnosisHistory, timeRange],
  );

  // Latest reading for the legend summary
  const latest = diagnosisHistory[0];

  // Build chart categories (x-axis labels)
  const categories = useMemo(
    () => chartData.map((entry) => `${entry.month.substring(0, 3)}, ${entry.year}`),
    [chartData],
  );

  // Extract series data
  const systolicData = useMemo(
    () => chartData.map((d) => d.blood_pressure.systolic.value),
    [chartData],
  );
  const diastolicData = useMemo(
    () => chartData.map((d) => d.blood_pressure.diastolic.value),
    [chartData],
  );

  // Highcharts configuration
  const chartOptions: Highcharts.Options = useMemo(
    () => ({
      chart: {
        type: "spline",
        backgroundColor: "transparent",
        height: 210,
        spacing: [10, 0, 10, 0],
        style: {
          fontFamily: "Manrope, sans-serif",
        },
      },
      title: {
        text: undefined,
      },
      credits: {
        enabled: false,
      },
      legend: {
        enabled: false,
      },
      xAxis: {
        categories,
        lineColor: "transparent",
        tickLength: 0,
        labels: {
          style: {
            color: CHART_COLORS.axisLabel,
            fontSize: "11px",
            fontFamily: "Manrope, sans-serif",
          },
        },
      },
      yAxis: {
        title: { text: undefined },
        min: 60,
        max: 180,
        tickInterval: 20,
        gridLineColor: CHART_COLORS.gridLine,
        gridLineDashStyle: "Solid",
        gridLineWidth: 0.5,
        labels: {
          style: {
            color: CHART_COLORS.axisLabel,
            fontSize: "11px",
            fontFamily: "Manrope, sans-serif",
          },
        },
      },
      tooltip: {
        shared: true,
        useHTML: true,
        backgroundColor: CHART_COLORS.tooltipBg,
        borderColor: "transparent",
        borderRadius: 8,
        shadow: false,
        style: {
          color: "#ffffff",
          fontSize: "12px",
          fontFamily: "Manrope, sans-serif",
        },
        formatter: function () {
          const points = this.points;
          if (!points) return "";
          let html = `<div style="padding:4px 2px">`;
          html += `<span style="font-size:11px;opacity:0.7">${this.x}</span><br/>`;
          points.forEach((point) => {
            html += `<span style="color:${point.color}">●</span> ${point.series.name}: <b>${point.y}</b> mmHg<br/>`;
          });
          html += `</div>`;
          return html;
        },
      },
      plotOptions: {
        spline: {
          lineWidth: 2.5,
          marker: {
            enabled: true,
            radius: 5,
            lineWidth: 2,
            lineColor: "#ffffff",
            symbol: "circle",
          },
          states: {
            hover: {
              lineWidthPlus: 1,
            },
          },
        },
      },
      series: [
        {
          name: "Systolic",
          type: "spline",
          data: systolicData,
          color: CHART_COLORS.systolic,
          marker: {
            fillColor: CHART_COLORS.systolic,
          },
        },
        {
          name: "Diastolic",
          type: "spline",
          data: diastolicData,
          color: CHART_COLORS.diastolic,
          marker: {
            fillColor: CHART_COLORS.diastolic,
          },
        },
      ],
    }),
    [categories, systolicData, diastolicData],
  );

  const handleTimeRangeChange = useCallback((value: number) => {
    setTimeRange(value);
    setDropdownOpen(false);
  }, []);

  const currentRangeLabel =
    TIME_RANGES.find((r) => r.value === timeRange)?.label ?? `Last ${timeRange} months`;

  return (
    <div id="blood-pressure-chart" className="bg-[#f4f0fe] rounded-card p-6">
      {/* Header Row */}
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-extrabold text-tc-text-primary">
          Blood Pressure
        </h3>

        {/* Time Range Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="bp-time-range-btn"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-1 text-sm text-tc-text-primary font-medium 
                       hover:opacity-80 transition-opacity duration-150"
          >
            {currentRangeLabel}
            <IoChevronDown
              size={16}
              className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-1 bg-white rounded-lg shadow-lg border border-tc-border z-20 min-w-[160px] overflow-hidden">
              {TIME_RANGES.map((range) => (
                <button
                  key={range.value}
                  onClick={() => handleTimeRangeChange(range.value)}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors duration-150
                    ${
                      timeRange === range.value
                        ? "bg-[#f4f0fe] text-tc-text-primary font-semibold"
                        : "text-tc-text-secondary hover:bg-gray-50"
                    }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart + Legend */}
      <div className="flex gap-6">
        {/* Highcharts Chart */}
        <div className="flex-1 min-w-0">
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </div>

        {/* Right Legend Panel */}
        <div className="w-[160px] shrink-0 space-y-5 pt-2">
          {/* Systolic */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded-full bg-tc-systolic" />
              <span className="text-sm font-semibold text-tc-text-primary">
                Systolic
              </span>
            </div>
            <p className="text-[26px] font-extrabold text-tc-text-primary leading-tight">
              {latest?.blood_pressure.systolic.value}
            </p>
            <LevelIndicator level={latest?.blood_pressure.systolic.levels} />
          </div>

          {/* Separator */}
          <div className="w-full h-px bg-black/10" />

          {/* Diastolic */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded-full bg-tc-diastolic" />
              <span className="text-sm font-semibold text-tc-text-primary">
                Diastolic
              </span>
            </div>
            <p className="text-[26px] font-extrabold text-tc-text-primary leading-tight">
              {latest?.blood_pressure.diastolic.value}
            </p>
            <LevelIndicator level={latest?.blood_pressure.diastolic.levels} />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Reusable sub-component ────────────────────────────────────────── */

interface LevelIndicatorProps {
  level?: string;
}

const LevelIndicator = ({ level }: LevelIndicatorProps) => {
  if (!level) return null;

  return (
    <div className="flex items-center gap-1 mt-1">
      {level === "Higher than Average" && (
        <IoCaretUp size={12} className="text-tc-text-primary" />
      )}
      {level === "Lower than Average" && (
        <IoCaretDown size={12} className="text-tc-text-primary" />
      )}
      <span className="text-xs text-tc-text-secondary">{level}</span>
    </div>
  );
};

export default BloodPressureChart;
