"use client";
import Cookies from "js-cookie";
import { AxiosError, AxiosStatic, InternalAxiosRequestConfig } from "axios";
import { AUTH_TOKEN_KEY, signOutTwo } from "@/components/utils/data";

// 1. Define the constant once at the top
const CLIENT_TOKEN =
	typeof btoa !== "undefined"
		? btoa("naijadaily-mobile:y2JSVIUKd4nAA4q4DxwWLnF0PvILEysf1Fkc4Pqu1wQ=")
		: Buffer.from(
				"naijadaily-mobile:y2JSVIUKd4nAA4q4DxwWLnF0PvILEysf1Fkc4Pqu1wQ=",
			).toString("base64");

export default function setupAxios(axios: AxiosStatic, store: any) {
	axios.defaults.headers.common["Accept"] = "application/json";

	axios.interceptors.request.use(
		(config: any) => {
			// 2. UNIVERSAL CLIENT AUTHENTICATION
			// This will now be sent on EVERY request automatically
			config.headers["X-Client-Authorization"] = `Basic ${CLIENT_TOKEN}`;

			// 3. DYNAMIC USER AUTHENTICATION
			const storeState = store?.getState() || {};
			const auth = storeState?.auth;
			const userToken = Cookies.get(AUTH_TOKEN_KEY) || auth?.token;

			if (userToken) {
				config.headers.Authorization = `Bearer ${userToken}`;
			}

			return config;
		},
		(err: any) => Promise.reject(err),
	);

	axios.interceptors.response.use(
		(response) => response,
		async (error: AxiosError) => {
			// 4. GLOBAL 401 HANDLER (Optimized to prevent reload loops)
			if (error.response?.status === 401) {
				const currentToken = Cookies.get(AUTH_TOKEN_KEY);
				// Only trigger signout if a token actually exists (meaning it just expired)
				if (currentToken) {
					signOutTwo();
				}
			}

			return Promise.reject(error);
		},
	);
}
