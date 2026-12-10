import AnalyticOverview from "@/components/Analytics/AnalyticOverview";
import KpiCards from "@/components/Analytics/KpiCards";

export default function page() {
  return (
    <div className="space-y-5">
      <KpiCards />
      <AnalyticOverview />
    </div>
  );
}
