"use client";

import { useEffect, useState } from "react";

export default function useApiRequest(request, serviceName) {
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
          console.info(`[${serviceName}] API connected`);
          setResult({ status: "success", error: null });
        }
      } catch (error) {
        if (!active) return;

        const detail = error?.response?.data?.detail;
        const message =
          typeof detail === "string"
            ? detail
            : error?.message || "The API request failed.";

        console.error(`[${serviceName}] API request failed: ${message}`, {
          status: error?.response?.status,
          url: error?.config?.url,
        });
        setResult({ status: "error", error: message });
      }
    }

    fetchData();

    return () => {
      active = false;
    };
  }, [request, serviceName]);

  return result;
}