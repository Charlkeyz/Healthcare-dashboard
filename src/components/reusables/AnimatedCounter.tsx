"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

interface AnimatedCounterProps {
	addedAmount?: number;
	value: number | string;
	className?: string;
}

const AnimatedCounter = ({
	addedAmount = 0,
	value,
	className,
}: AnimatedCounterProps) => {
	const count = useMotionValue(0);

	// ── 🛡️ CONFIGURATION ──
	const BASE_JACKPOT = addedAmount; // Static ₦50 Million base

	const getTargetValue = () => {
		const numericValue = typeof value === "string" ? parseFloat(value) : value;
		// Logic: (API Kobo Value / 100) + 50 Million Base
		const liveContribution = isNaN(numericValue) ? 0 : numericValue / 100;
		return BASE_JACKPOT + liveContribution;
	};

	const [display, setDisplay] = useState({ head: "", tail: "" });

	useEffect(() => {
		const target = getTargetValue();

		const unsubscribe = count.on("change", (latest) => {
			const formatted = latest.toLocaleString("en-NG", {
				minimumFractionDigits: 2,
				maximumFractionDigits: 2,
			});

			const dotIndex = formatted.lastIndexOf(".");
			setDisplay({
				head: `₦ ${formatted.substring(0, dotIndex + 1)}`,
				tail: formatted.substring(dotIndex + 1),
			});
		});

		const controls = animate(count, target, {
			duration: 3.5, // 3.5s for a dramatic build-up
			ease: "circOut",
		});

		return () => {
			unsubscribe();
			controls.stop();
		};
	}, [value, count]);

	return (
		<h2 className={className}>
			<span className='tabular-nums'>{display.head}</span>
			<motion.span
				animate={{
					opacity: [1, 0.4, 1],
					textShadow: [
						"0 0 5px rgba(255,255,255,0)",
						"0 0 15px rgba(255,255,255,0.6)", // Brighter pulse for high stakes
						"0 0 5px rgba(255,255,255,0)",
					],
				}}
				transition={{
					duration: 1.6, // Faster, "aggressive" flicker for 50M+ amounts
					repeat: Infinity,
					ease: "linear",
				}}
				className='text-white tabular-nums font-mono'
			>
				{display.tail}
			</motion.span>
		</h2>
	);
};

export default AnimatedCounter;
