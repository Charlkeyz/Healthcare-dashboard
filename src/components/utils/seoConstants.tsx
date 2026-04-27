import { Metadata } from "next";
import { ogImage } from "../../../public";

export const websiteName = "";
export const shortName = "";
export const websiteUrl = "https://www.google.com";

export const SEODATA = {
	defaultOGImage: ogImage.src,

	// ─── HOME / DEFAULT ────────────────────────────────────────────────────────
	default: {
		title: `${websiteName}`,
		description: ``,
		url: `${websiteUrl}`,
		keywords: "",
	},

	home: {
		title: `${websiteName}`,
		description: ``,
		url: `${websiteUrl}`,
		keywords: "",
	},
};

/**
 * Helper to generate page-specific metadata
 */
export function constructMetadata(
	key: Exclude<keyof typeof SEODATA, "defaultOGImage">,
	path?: string,
): Metadata {
	const data = SEODATA[key] || SEODATA.default;
	const title = data.title;
	const description = data.description;
	// Use the hardcoded URL in SEODATA or the dynamic current path
	const canonicalUrl = path ? `${websiteUrl}${path}` : data.url;

	return {
		metadataBase: new URL(websiteUrl),
		applicationName: websiteName,
		title: title,
		description: description,
		manifest: "/manifest.json",
		keywords: data.keywords,
		alternates: {
			canonical: canonicalUrl,
		},
		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
				"max-video-preview": -1,
				"max-image-preview": "large",
				"max-snippet": -1,
			},
		},
		icons: {
			icon: "/favicon.ico",
			apple: "/pwa_images/apple-splash-1334-750.jpg",
		},
		appleWebApp: {
			capable: true,
			statusBarStyle: "default",
			title: title,
		},
		formatDetection: {
			telephone: false,
		},
		openGraph: {
			type: "website",
			url: canonicalUrl,
			siteName: shortName,
			title: title,
			description: description,
			locale: "en_NG",
			images: [
				{
					url: SEODATA.defaultOGImage,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: title,
			description: description,
			images: [SEODATA.defaultOGImage],
			site: "@Healthcare",
		},
	};
}
