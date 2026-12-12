import InsightCards from "./InsightCards";
import InsightChartSection from "./InsightChartSection";
import InsightHistory from "./InsightHistory";
import OverallAISummary from "./OverallAISummary";

export default function InsightContent() {
  return (
    <div className="space-y-5">
      <OverallAISummary />
      <InsightCards />
      <InsightChartSection />
      <InsightHistory />
    </div>
  );
}
