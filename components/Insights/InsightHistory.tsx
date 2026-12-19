import { RotateCcwClock } from "lucide-react";
import InsightChartCard from "./cards/InsightChartCard";
import InsightHistoryTable from "./InsightHistoryTable";

export default function InsightHistory() {
  return (
    <div>
      <InsightChartCard
        label="Insight History"
        icon={RotateCcwClock}
        value="Previously generated AI insights and summaries"
        iconColor="text-indigo-600"
      >
        <InsightHistoryTable />
      </InsightChartCard>
    </div>
  );
}
