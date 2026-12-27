"use client";

import { BotMessageSquare } from "lucide-react";
import ApiRequestStatus from "@/components/api-request-status";
import FeaturePlaceholder from "@/components/feature-placeholder";
import useApiRequest from "@/hooks/use-api-request";
import { requestRagAnswer } from "@/api/endpoints";

const checkRagEndpoint = () =>
  requestRagAnswer({ query: "What factors help startups succeed?" });

export default function RagPage() {
  const request = useApiRequest(checkRagEndpoint, "RAG");

  return (
    <div className="flex flex-col gap-4">
      <FeaturePlaceholder
        icon={BotMessageSquare}
        title="RAG Assistant"
        description="Ask questions and receive AI-generated answers using retrieval-augmented generation over curated startup data."
      />
      <ApiRequestStatus {...request} serviceName="RAG" />
    </div>
  );
}
