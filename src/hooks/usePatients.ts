"use client";

import { useState, useEffect } from "react";

const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";
const AUTH_USER = "coalition";
const AUTH_PASS = "skills-test";

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPatients() {
      try {
        setLoading(true);
        const headers = new Headers();
        headers.set(
          "Authorization",
          "Basic " + btoa(`${AUTH_USER}:${AUTH_PASS}`),
        );

        const response = await fetch(API_URL, { headers });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: Patient[] = await response.json();
        setPatients(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch patients",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchPatients();
  }, []);

  return { patients, loading, error };
}
