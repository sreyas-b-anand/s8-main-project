"use client";

import { DollarSign } from "lucide-react";
import ApiRequestStatus from "@/components/api-request-status";
import FeaturePlaceholder from "@/components/feature-placeholder";
import useApiRequest from "@/hooks/use-api-request";
import { requestFundingAnalysis } from "@/api/endpoints";

const checkFundingAnalysis = () =>
  requestFundingAnalysis({
    startup_name: "Example startup",
    founder_name: "Example founder",
    industry: "Technology",
    funding_amount: 0,
  });

export default function FundingAnalysisPage() {
  const request = useApiRequest(checkFundingAnalysis, "Funding analysis");

  return (
    <div className="flex flex-col gap-4">
      <FeaturePlaceholder
        icon={DollarSign}
        title="Funding Analysis"
        description="Provide startup parameters and get matched with relevant investor types and potential funding opportunities."
      />
      <ApiRequestStatus {...request} serviceName="Funding analysis" />
    </div>
  );
}
