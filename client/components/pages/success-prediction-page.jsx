"use client";

import { TrendingUp } from "lucide-react";
import ApiRequestStatus from "@/components/api-request-status";
import FeaturePlaceholder from "@/components/feature-placeholder";
import useApiRequest from "@/hooks/use-api-request";
import { requestSuccessPrediction } from "@/api/endpoints";

const checkSuccessPrediction = () =>
  requestSuccessPrediction({ input_data: "Example startup metrics" });

export default function SuccessPredictionPage() {
  const request = useApiRequest(checkSuccessPrediction, "Success prediction");

  return (
    <div className="flex flex-col gap-4">
      <FeaturePlaceholder
        icon={TrendingUp}
        title="Success Prediction"
        description="Input key startup metrics and receive a predicted success percentage based on trained AI models."
      />
      <ApiRequestStatus {...request} serviceName="Success prediction" />
    </div>
  );
}
