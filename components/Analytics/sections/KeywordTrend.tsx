import AnalyticsCard from "../cards/AnalyticCard";
import KeywordTrendTable from "../KeywordTrendTable";
import { Tag } from "lucide-react";

export default function KeywordTrend() {
  return (
    <div>
      <AnalyticsCard title={"Keyword Trends"} icon={Tag}>
        <KeywordTrendTable />
      </AnalyticsCard>
    </div>
  );
}
