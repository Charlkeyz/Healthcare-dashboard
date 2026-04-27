import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { websiteName } from "./seoConstants";

export const IMAGE_URL = process.env.NEXT_PUBLIC_WP_IMAGE_URL || "";
export const AUTH_TOKEN_KEY = "HEALTHCARE_LOGIN_ACCESS";
export let hasSignedOut = false;

export const signOut = () => {
	if (hasSignedOut) return;
	hasSignedOut = true;

	// 🚨 Save the current path before logging out
	if (typeof window !== "undefined") {
		localStorage.setItem(
			`${websiteName}RedirectAfterLogin`,
			window.location.href,
		);
	}
	Cookies.remove(AUTH_TOKEN_KEY);
	toast.success("Logged out successfully!");
};

export const signOutTwo = () => {
	if (hasSignedOut) return;
	hasSignedOut = true;

	// 🚨 Save the current path before logging out
	if (typeof window !== "undefined") {
		localStorage.setItem(
			`${websiteName}RedirectAfterLogin`,
			window.location.href,
		);
	}
	Cookies.remove(AUTH_TOKEN_KEY);
	window.location.pathname = "/";
};
