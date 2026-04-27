"use client";

import React, { useState } from "react";
import { FiDownload } from "react-icons/fi";

interface LabResultsProps {
	labResults: string[];
}

const LabResults = ({ labResults }: LabResultsProps) => {
	const [activeResult, setActiveResult] = useState("CT Scans");

	return (
		<div id='lab-results' className='bg-white rounded-card p-6 mt-5'>
			<h3 className='text-2xl font-extrabold text-tc-text-primary mb-4'>
				Lab Results
			</h3>

			<div className='lab-results-scroll overflow-y-auto max-h-[260px] pr-2'>
				{labResults.map((result, index) => {
					const isActive = activeResult === result || (activeResult === "CT Scans" && result.includes("CT Scan"));
					return (
						<div
							key={`${result}-${index}`}
							onClick={() => setActiveResult(result)}
							className={`flex items-center justify-between py-2.5 px-4 rounded-md cursor-pointer transition-colors group mb-1 ${
								isActive ? "bg-tc-bg" : "hover:bg-tc-bg"
							}`}
						>
							<span className='text-[13px] text-tc-text-primary font-medium'>
								{result}
							</span>
							<button
								className='text-tc-text-primary opacity-80 group-hover:opacity-100 transition-opacity'
								title={`Download ${result}`}
							>
								<FiDownload size={18} />
							</button>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default LabResults;
