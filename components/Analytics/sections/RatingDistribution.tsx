import AnalyticsCard from "../cards/AnalyticCard";
import { PieChart } from "lucide-react";
import RatingsDistributionChart from "../charts/RatingsDistributionChart";
import ChartLegends from "../ChartLegends";

export default function RatingDistribution() {
  return (
    <div>
      <AnalyticsCard
        title={"Google vs Yelp Rating Distribution"}
        icon={PieChart}
        legend={
          <ChartLegends
            items={[
              { label: "Google (843)", bgColor: "bg-violet-700" },
              { label: "Yelp (405)", bgColor: "bg-violet-400" },
            ]}
          />
        }
      >
        <RatingsDistributionChart />
      </AnalyticsCard>
    </div>
  );
}
