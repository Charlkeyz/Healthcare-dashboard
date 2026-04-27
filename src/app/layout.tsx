import "../app/global.css";
import React from "react";
import { Metadata } from "next";
import { Manrope } from "next/font/google";

const manrope = Manrope({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700", "800"],
	style: ["normal"],
});

export const metadata: Metadata = {
	title: "Tech.Care - Patient Dashboard",
	description:
		"Healthcare admin dashboard for managing patient records, diagnosis history, and lab results.",
	keywords: ["healthcare", "dashboard", "patients", "medical", "tech.care"],
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang='en'>
			<body className={`${manrope.className} antialiased`}>{children}</body>
		</html>
	);
}
