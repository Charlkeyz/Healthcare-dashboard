"use client";

import React from "react";
import { Pagination } from "@heroui/react";
import { motion } from "framer-motion";

interface GamePaginationProps {
	currentPage: number;
	totalPages: number;
	totalResults: number;
	rowsPerPage: number;
	onChange: (page: number) => void;
	color?: "primary" | "secondary";
}

const GamePagination = ({
	currentPage,
	totalPages,
	totalResults,
	rowsPerPage,
	onChange,
	color = "primary",
}: GamePaginationProps) => {
	const startEntry = (currentPage - 1) * rowsPerPage + 1;
	const endEntry = Math.min(currentPage * rowsPerPage, totalResults);

	// Theme Mapping
	const activeColorClass =
		color === "primary" ? "bg-primary-500" : "bg-secondary-300";
	const textColorClass =
		color === "primary" ? "text-primary-500" : "text-secondary-300";
	const shadowClass =
		color === "primary"
			? "shadow-[0_0_20px_rgba(0,255,133,0.4)]"
			: "shadow-[0_0_20px_rgba(23,123,200,0.4)]";

	return (
		<div className='flex flex-col lg:flex-row items-center justify-between gap-3 py-1 lg:py-8 w-full'>
			{/* ── LEFT: RESULTS SUMMARY ── */}
			<div className='flex items-center gap-3 text-center sm:text-left'>
				<div
					className={`size-1.5 sm:size-2 rounded-full ${activeColorClass} animate-pulse shadow-glow shrink-0`}
				/>
				<p className='text-[9px] sm:text-[10px] font-black uppercase tracking-widest sm:tracking-[0.2em] text-zinc-600 leading-relaxed'>
					Displaying <span className='text-zinc-100'>{startEntry}</span> —{" "}
					<span className='text-zinc-100'>{endEntry}</span>
					<span className='mx-1'>of</span>
					<span className='text-zinc-100'>
						{totalResults?.toLocaleString()}
					</span>
				</p>
			</div>

			{/* ── RIGHT: ARCADE PAGINATION (Responsive Scaling) ── */}
			{totalPages > 1 && (
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					className='w-full sm:w-auto flex justify-center'
				>
					<Pagination
						isCompact
						showControls
						total={totalPages}
						page={currentPage}
						onChange={onChange}
						// siblings={1} is default, handles ellipses on mobile
						classNames={{
							wrapper:
								"gap-1 sm:gap-2 p-1 bg-black border border-white/10 rounded-xl sm:rounded-2xl shadow-2xl",
							item: "bg-transparent text-zinc-600 font-black text-[10px] sm:text-[11px] rounded-lg sm:rounded-xl hover:text-white transition-all min-w-8 h-8 sm:min-w-10 sm:h-10",
							cursor: `${activeColorClass} text-black font-black shadow-lg ${shadowClass} min-w-8 h-8 sm:min-w-10 sm:h-10 rounded-lg sm:rounded-xl`,
							prev: `bg-zinc-900 border border-white/5 ${textColorClass} hover:border-white/10 transition-all min-w-8 h-8 sm:min-w-10 sm:h-10 rounded-lg sm:rounded-xl active:scale-90`,
							next: `bg-zinc-900 border border-white/5 ${textColorClass} hover:border-white/10 transition-all min-w-8 h-8 sm:min-w-10 sm:h-10 rounded-lg sm:rounded-xl active:scale-90`,
						}}
					/>
				</motion.div>
			)}
		</div>
	);
};

export default GamePagination;
