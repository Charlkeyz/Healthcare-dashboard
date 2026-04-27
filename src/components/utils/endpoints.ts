import axios from "axios";

export const API_URL =
  process.env.NEXT_PUBLIC_BACK_URL ||
  "https://fedskillstest.coalitiontechnologies.workers.dev";
export const BaseUrl = process.env.NEXT_PUBLIC_FRONT_URL || "";
export const GoogleAnalyticsId = process.env.NEXT_PUBLIC_GA || "";

// ── Auth ─────────────────────────────────────────────────────────────────────
const AUTH_USER = process.env.NEXT_PUBLIC_API_USER || "coalition";
const AUTH_PASS = process.env.NEXT_PUBLIC_API_PASS || "skills-test";

const authHeaders = {
  "Content-Type": "application/json",
  Authorization:
    "Basic " +
    (typeof btoa !== "undefined" ?
      btoa(`${AUTH_USER}:${AUTH_PASS}`)
    : Buffer.from(`${AUTH_USER}:${AUTH_PASS}`).toString("base64")),
};

export const getPatients = async () =>
  axios.get(`${API_URL}`, {
    headers: authHeaders,
  });
