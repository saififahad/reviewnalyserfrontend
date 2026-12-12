import { actions, complaints, strengths } from "@/data/insights-page";
import {
  CheckCircle2,
  TargetIcon,
  TriangleExclamationPoint,
} from "lucide-react";
import InsightCard from "./InsightCard";

export default function InsightCards() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <InsightCard
        label="Top Strengths"
        icon={CheckCircle2}
        items={strengths}
        variant="strength"
      />
      <InsightCard
        label="Top Complaints"
        icon={TriangleExclamationPoint}
        items={complaints}
        variant="complaint"
      />
      <InsightCard
        label="Suggested Actions"
        icon={TargetIcon}
        items={actions}
        variant="action"
      />
    </div>
  );
}
