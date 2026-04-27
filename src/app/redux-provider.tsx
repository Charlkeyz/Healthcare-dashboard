"use client";
import store from "@/components/set-up/redux/store";
import React, { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "react-query";
import { Provider } from "react-redux";
import * as _redux from "../components/set-up";
import { ToastContainer } from "react-toastify";
// @ts-ignore
import "react-toastify/dist/ReactToastify.css";
import LoadingBar, { LoadingBarRef } from "react-top-loading-bar";
import { HeroUIProvider } from "@heroui/react";
import { ToastProvider } from "@heroui/toast";
import axios from "axios";
import { themeColor } from "@/components/utils/constants";

_redux.setupAxios(axios, store);
export const loadingBarRef = React.createRef<LoadingBarRef | null>();

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			refetchOnReconnect: false,
			retry: 1,
			staleTime: 5 * 60 * 1000, // 5 minutes default
		},
	},
});

export default function ReduxProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	useEffect(() => {
		if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
			window.addEventListener("load", () => {
				navigator.serviceWorker
					.register("/sw.js")
					.then((reg) => console.log("Service Worker registered:", reg))
					.catch((err) =>
						console.error("Service Worker registration failed:", err),
					);
			});
		}
	}, []);

	return (
		<HeroUIProvider>
			<LoadingBar
				color={themeColor}
				ref={loadingBarRef as React.RefObject<LoadingBarRef>}
				height={5}
			/>
			<QueryClientProvider client={queryClient}>
				<ToastContainer position='top-right' hideProgressBar />
				<ToastProvider placement='top-right' />
				<Provider store={store}>{children}</Provider>
			</QueryClientProvider>
		</HeroUIProvider>
	);
}
