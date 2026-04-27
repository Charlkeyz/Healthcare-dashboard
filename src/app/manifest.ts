import {
	SEODATA,
	shortName,
	websiteName,
} from "@/components/utils/seoConstants";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: websiteName,
		short_name: shortName,
		description: SEODATA?.default?.description,
		start_url: "/?source=pwa",
		scope: "/",
		id: "/",
		display: "standalone",
		orientation: "portrait",
		lang: "en-US",
		dir: "auto",
		theme_color: "#FFD552",
		background_color: "#F8F8F8",
		categories: ["productivity", "utilities"],
		icons: [
			{
				src: "/pwa/manifest-icon-192.maskable.png",
				sizes: "192x192",
				type: "image/png",
				purpose: "any",
			},
			{
				src: "/pwa/manifest-icon-192.maskable.png",
				sizes: "192x192",
				type: "image/png",
				purpose: "maskable",
			},
			{
				src: "/pwa/manifest-icon-512.maskable.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "any",
			},
			{
				src: "/pwa/manifest-icon-512.maskable.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "maskable",
			},
			{
				src: "/pwa/apple-icon-180.png",
				sizes: "180x180",
				type: "image/png",
				purpose: "any",
			},
		],
		screenshots: [
			{
				src: "/pwa/apple-splash-1668-2388.png",
				sizes: "1668x2388",
				type: "image/png",
				form_factor: "wide",
				label: "Homescreen of Naija Daily",
			},
			{
				src: "/pwa/apple-splash-2388-1668.png",
				sizes: "2388x1668",
				type: "image/png",
				label: "Homescreen of Naija Daily",
				platform: "ipados",
				form_factor: "wide",
			},
			{
				src: "/pwa/apple-splash-2732-2048.png",
				sizes: "2732x2048",
				type: "image/png",
				label: "Homescreen of Naija Daily",
				form_factor: "wide",
			},
		],
	};
}
