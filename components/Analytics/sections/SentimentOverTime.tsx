import AnalyticsCard from "../cards/AnalyticCard";
import { TrendingUp } from "lucide-react";
import ChartLegends from "../ChartLegends";
import SentimentOverTimeChart from "../charts/SentimentOverTimeChart";

export default function SentimentOverTime() {
  return (
    <div>
      <AnalyticsCard
        title={"Sentiments Over Time"}
        icon={TrendingUp}
        legend={
          <ChartLegends
            items={[
              { label: "Negative", bgColor: "bg-rose-500" },
              { label: "Neutral", bgColor: "bg-gray-400" },
              { label: "Positive", bgColor: "bg-green-500" },
            ]}
          />
        }
      >
        <SentimentOverTimeChart />
      </AnalyticsCard>
    </div>
  );
}
