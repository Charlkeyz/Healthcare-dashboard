import { websiteUrl } from "@/components/utils/seoConstants";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const routes = ["", "/categories"];

	const staticMaps = routes.map((route) => ({
		url: `${websiteUrl}${route}`,
		lastModified: new Date().toISOString(),
		changeFrequency: "daily" as const,
		priority: route === "" ? 1.0 : 0.8,
	}));

	const categoryIds = ["1", "2", "3", "4", "5", "6", "7"];
	const categoryMaps = categoryIds.map((id) => ({
		url: `${websiteUrl}/categories/${id}`,
		lastModified: new Date().toISOString(),
		changeFrequency: "weekly" as const,
		priority: 0.7,
	}));

	return [...staticMaps, ...categoryMaps];
}
