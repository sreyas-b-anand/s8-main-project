"use client";

import { useEffect, useState } from "react";

export default function useApiRequest(request) {
  const [result, setResult] = useState({
    status: "loading",
    error: null,
  });

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        await request();

        if (active) {
          setResult({ status: "success", error: null });
        }
      } catch (error) {
        if (!active) return;

        const detail = error.response?.data?.detail;
        const message =
          typeof detail === "string"
            ? detail
            : error.message || "The API request failed.";

        setResult({ status: "error", error: message });
      }
    }

    fetchData();

    return () => {
      active = false;
    };
  }, [request]);

  return result;
}