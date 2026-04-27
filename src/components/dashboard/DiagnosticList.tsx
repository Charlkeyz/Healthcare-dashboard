"use client";

import React from "react";

interface DiagnosticListProps {
  diagnosticList: DiagnosticItem[];
}

const DiagnosticList = ({ diagnosticList }: DiagnosticListProps) => {
  return (
    <div id="diagnostic-list" className="bg-white rounded-card p-6">
      <h3 className="text-2xl font-extrabold text-tc-text-primary mb-5">
        Diagnostic List
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-tc-border">
              <th className="text-left text-sm font-bold text-tc-text-primary pb-3 pr-4">
                Problem/Diagnosis
              </th>
              <th className="text-left text-sm font-bold text-tc-text-primary pb-3 pr-4">
                Description
              </th>
              <th className="text-left text-sm font-bold text-tc-text-primary pb-3">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {diagnosticList.map((item, index) => (
              <tr
                key={`${item.name}-${index}`}
                className="border-b border-tc-border last:border-b-0">
                <td className="py-4 pr-4 text-sm text-tc-text-primary font-medium">
                  {item.name}
                </td>
                <td className="py-4 pr-4 text-sm text-tc-text-secondary leading-relaxed">
                  {item.description}
                </td>
                <td className="py-4 text-sm text-tc-text-secondary">
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticList;
