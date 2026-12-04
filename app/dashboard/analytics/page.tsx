import KpiCards from "@/components/Analytics/KpiCards";
import SentimentPeriod from "@/components/Analytics/SentimentOverTime";

export default function page() {
  return (
    <div className="space-y-5">
      <KpiCards />
      <SentimentPeriod />
    </div>
  );
}
