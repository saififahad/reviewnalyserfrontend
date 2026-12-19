import { PieChart, TrendingUp } from "lucide-react";
import SentimentDistributionChart from "../charts/SentimentDistributionChart";
import ReviewTrendChart from "../charts/ReviewTrendChart";
import DashboardCard from "../cards/DashboardCard";

export default function AnalyticsCharts() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 w-full min-w-0">
      <div className="min-w-0 xl:col-span-2">
        <DashboardCard
          label="Review Trend"
          value="Track how your review sentiment changes over time."
          icon={TrendingUp}
          iconColor="text-violet-600"
          iconBgColor="bg-violet-50"
        >
          <ReviewTrendChart />
        </DashboardCard>
      </div>
      <div className="min-w-0 xl:col-span-1">
        <DashboardCard
          label="Sentiment Distribution"
          value="Overall sentiment of analyzed reviews."
          icon={PieChart}
          iconColor="text-violet-600"
          iconBgColor="bg-violet-50"
        >
          <SentimentDistributionChart />
        </DashboardCard>
      </div>
    </div>
  );
}
