import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				tc: {
					bg: "#f6f7fa",
					white: "#ffffff",
					primary: "#01f0d0",
					"primary-dark": "#00c4a8",
					"text-primary": "#072635",
					"text-secondary": "#707070",
					"text-muted": "#939393",
					border: "#ededed",
					systolic: "#e66fd2",
					diastolic: "#8c6fe6",
					"heart-bg": "#ffe6e9",
					"resp-bg": "#e0f3fa",
					"temp-bg": "#ffe6e9",
					"nav-active": "#01f0d0",
				},
			},
			borderRadius: {
				card: "16px",
			},
			fontFamily: {
				manrope: ["Manrope", "sans-serif"],
			},
		},
	},
	plugins: [],
};

export default config;
