import { websiteUrl } from "@/components/utils/seoConstants";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: [
				"/api/",
				"/_not-found",
				"/dashboard/profile",
				"/dashboard/wallet",
			],
		},
		sitemap: `${websiteUrl}/sitemap.xml`,
	};
}
