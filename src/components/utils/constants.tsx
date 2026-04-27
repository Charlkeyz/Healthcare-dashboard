import { ReactNode } from "react";
import {
	MdOutlineGridView,
	MdOutlineHistory,
	MdOutlineLeaderboard,
	MdOutlinePersonOutline,
	MdOutlineWallet,
} from "react-icons/md";
import {
	RiFacebookCircleFill,
	RiInstagramFill,
	RiTiktokFill,
	RiWhatsappFill,
} from "react-icons/ri";

export const formatDuration = (seconds: number): string => {
	const hours = Math.floor(seconds / 3600);
	const remainingMinutes = Math.floor((seconds % 3600) / 60);
	const remainingSeconds = seconds % 60;

	const formatNumber = (
		num: number,
		singular: string,
		plural: string,
	): string => `${num} ${num === 1 ? singular : plural}`;

	const formattedHours = hours > 0 ? formatNumber(hours, "hour", "hours") : "";
	const formattedMinutes =
		remainingMinutes > 0
			? formatNumber(remainingMinutes, "minute", "minutes")
			: "";
	const formattedSeconds =
		remainingSeconds > 0
			? formatNumber(remainingSeconds, "second", "seconds")
			: "";

	const parts = [formattedHours, formattedMinutes, formattedSeconds].filter(
		Boolean,
	);

	return parts.join(" - ");
};

export function formatDateYMD(dateString: string) {
	const date = new Date(dateString);
	const formattedDate = date.toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
	return formattedDate; // Returns the formatted date string
}

export const generateAvatarOptions = (count: number = 20) => {
	return Array.from({ length: count }, (_, i) => ({
		seed: `user${i + 1}`,
		name: `Avatar ${i + 1}`,
	}));
};

export const getAvatarUrl = (seed: string) =>
	`https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}`;

// ── Status color config ──

export const companyAddress = "";
export const companyPhone = "";
export const companyEmail = "";
export const companyLicense = "";
export const themeColor = "#FFCC00";
export const FiveMinId = 2;

export const footerSections = [
	{
		title: "Quick Links",
		links: [
			{ label: "How to Play", href: "/how-to-play" },
			{ label: "Game Rules", href: "/game-rules" },
			{ label: "FAQ", href: "/faq" },
			{ label: "Support Center", href: "/contact-us" },
			// { label: "Subscription", href: "/my-subscription" },
			{ label: "Winners", href: "#winners" },
		],
	},
	{
		title: "Legal",
		links: [
			{ label: "Terms of Service", href: "/terms" },
			{ label: "Privacy Policy", href: "/privacy" },
			{ label: "Responsible Gaming", href: "/responsible-gaming" },
		],
	},
];

export const gameShareIcon = [
	{
		id: "whatsapp",
		icon: RiWhatsappFill,
		color: "text-[#25D366]",
		bg: "bg-[#25D366]/10",
	},
	{
		id: "facebook",
		icon: RiFacebookCircleFill,
		color: "text-[#1877F2]",
		bg: "bg-[#1877F2]/10",
	},
	{
		id: "instagram",
		icon: RiInstagramFill,
		color: "text-[#E4405F]",
		bg: "bg-[#E4405F]/10",
	},
	{
		id: "tiktok",
		icon: RiTiktokFill,
		color: "text-white",
		bg: "bg-white/10",
	},
];

export interface NavItem {
	href: string;
	label: string;
	icon: ReactNode;
}

export const navItems: NavItem[] = [
	{ href: "/dashboard", label: "Games", icon: <MdOutlineGridView /> },
	{
		href: "/dashboard/entries",
		label: "My Entries",
		icon: <MdOutlineHistory />,
	},
	{
		href: "/dashboard/wallet",
		label: "Wallet",
		icon: <MdOutlineWallet />,
	},
	{
		href: "/dashboard/leaderboard",
		label: "Leaderboard",
		icon: <MdOutlineLeaderboard />,
	},
	{
		href: "/dashboard/profile",
		label: "Profile",
		icon: <MdOutlinePersonOutline />,
	},
];
