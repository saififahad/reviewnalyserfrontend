import AnalyticsCard from "../cards/AnalyticCard";
import ReviewsPerWeekChart from "../charts/ReviewsPerWeekChart";
import { ChartNoAxesColumnIncreasing } from "lucide-react";
import ChartLegends from "../ChartLegends";

export default function ReviewTrends() {
  return (
    <div>
      <AnalyticsCard
        title={"Reviews Per Week"}
        icon={ChartNoAxesColumnIncreasing}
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
        <ReviewsPerWeekChart />
      </AnalyticsCard>
    </div>
  );
}
