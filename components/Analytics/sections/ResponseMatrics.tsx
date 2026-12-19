import AnalyticsCard from "../cards/AnalyticCard";
import ResponseMatricsCard from "../ResponseMatricsCard";
import { MessageCircle } from "lucide-react";

export default function ResponseMatrics() {
  return (
    <div className="h-full">
      <AnalyticsCard title={"Response Metrics"} icon={MessageCircle}>
        <ResponseMatricsCard />
      </AnalyticsCard>
    </div>
  );
}
