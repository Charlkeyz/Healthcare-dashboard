"use client";

import React, { useRef, useEffect, useState } from "react";

import { IoChevronDown, IoCaretUp, IoCaretDown } from "react-icons/io5";

interface BloodPressureChartProps {
  diagnosisHistory: DiagnosisEntry[];
}

const BloodPressureChart = ({ diagnosisHistory }: BloodPressureChartProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [timeRange, setTimeRange] = useState(6); // months to show

  // Get the last N months of data
  const chartData = diagnosisHistory.slice(0, timeRange).reverse();

  // Latest reading for the legend
  const latest = diagnosisHistory[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || chartData.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Chart area
    const paddingLeft = 40;
    const paddingRight = 20;
    const paddingTop = 20;
    const paddingBottom = 40;
    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;

    // Y axis range
    const minY = 60;
    const maxY = 180;
    const yRange = maxY - minY;

    // Grid lines
    const gridValues = [60, 80, 100, 120, 140, 160, 180];
    ctx.strokeStyle = "#f0f0f0";
    ctx.lineWidth = 1;
    ctx.font = "11px Manrope, sans-serif";
    ctx.fillStyle = "#939393";
    ctx.textAlign = "right";

    gridValues.forEach((val) => {
      const y =
        paddingTop + chartHeight - ((val - minY) / yRange) * chartHeight;
      ctx.beginPath();
      ctx.moveTo(paddingLeft, y);
      ctx.lineTo(width - paddingRight, y);
      ctx.stroke();
      ctx.fillText(val.toString(), paddingLeft - 8, y + 4);
    });

    // X axis labels
    ctx.textAlign = "center";
    ctx.fillStyle = "#939393";
    chartData.forEach((entry, i) => {
      const x = paddingLeft + (i / (chartData.length - 1 || 1)) * chartWidth;
      const label = `${entry.month.substring(0, 3)}, ${entry.year}`;
      ctx.fillText(label, x, height - 10);
    });

    // Draw curves
    const drawCurve = (values: number[], color: string, dotColor: string) => {
      if (values.length < 2) return;

      const points = values.map((val, i) => ({
        x: paddingLeft + (i / (values.length - 1 || 1)) * chartWidth,
        y: paddingTop + chartHeight - ((val - minY) / yRange) * chartHeight,
      }));

      // Draw smooth curve
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      for (let i = 0; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
      ctx.stroke();

      // Draw dots
      points.forEach((point) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    };

    const systolicValues = chartData.map(
      (d) => d.blood_pressure.systolic.value,
    );
    const diastolicValues = chartData.map(
      (d) => d.blood_pressure.diastolic.value,
    );

    drawCurve(systolicValues, "#e66fd2", "#e66fd2");
    drawCurve(diastolicValues, "#8c6fe6", "#8c6fe6");
  }, [chartData]);

  return (
    <div id="blood-pressure-chart" className="bg-[#f4f0fe] rounded-card p-6">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-extrabold text-tc-text-primary">
          Blood Pressure
        </h3>
        <button className="flex items-center gap-1 text-sm text-tc-text-primary font-medium">
          Last {timeRange} months
          <IoChevronDown size={16} />
        </button>
      </div>

      <div className="flex gap-8">
        {/* Chart */}
        <div className="flex-1">
          <canvas
            ref={canvasRef}
            className="w-full"
            style={{ height: "200px" }}
          />
        </div>

        {/* Legend */}
        <div className="w-[160px] space-y-5 pt-2">
          {/* Systolic */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded-full bg-tc-systolic"></span>
              <span className="text-sm font-semibold text-tc-text-primary">
                Systolic
              </span>
            </div>
            <p className="text-[26px] font-extrabold text-tc-text-primary leading-tight">
              {latest?.blood_pressure.systolic.value}
            </p>
            <div className="flex items-center gap-1 mt-1">
              {(
                latest?.blood_pressure.systolic.levels === "Higher than Average"
              ) ?
                <IoCaretUp size={12} className="text-tc-text-primary" />
              : (
                latest?.blood_pressure.systolic.levels === "Lower than Average"
              ) ?
                <IoCaretDown size={12} className="text-tc-text-primary" />
              : null}
              <span className="text-xs text-tc-text-secondary">
                {latest?.blood_pressure.systolic.levels}
              </span>
            </div>
          </div>

          {/* Separator */}
          <div className="w-full h-px bg-black/10"></div>

          {/* Diastolic */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded-full bg-tc-diastolic"></span>
              <span className="text-sm font-semibold text-tc-text-primary">
                Diastolic
              </span>
            </div>
            <p className="text-[26px] font-extrabold text-tc-text-primary leading-tight">
              {latest?.blood_pressure.diastolic.value}
            </p>
            <div className="flex items-center gap-1 mt-1">
              {(
                latest?.blood_pressure.diastolic.levels ===
                "Higher than Average"
              ) ?
                <IoCaretUp size={12} className="text-tc-text-primary" />
              : (
                latest?.blood_pressure.diastolic.levels === "Lower than Average"
              ) ?
                <IoCaretDown size={12} className="text-tc-text-primary" />
              : null}
              <span className="text-xs text-tc-text-secondary">
                {latest?.blood_pressure.diastolic.levels}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;
