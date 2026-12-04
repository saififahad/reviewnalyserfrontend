import AnalyticsCards from "@/components/Analytics/AnalyticCards";
import KpiCards from "@/components/Analytics/KpiCards";

export default function page() {
  return (
    <div className="space-y-5">
      <KpiCards />
      <AnalyticsCards />
    </div>
  );
}
