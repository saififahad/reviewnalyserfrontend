import DateRangeLabel from "./sections/DateRangeLabel";
import KpiCards from "./cards/KpiCards";
import AnalyticsCharts from "./sections/AnalyticsCharts";
import ReviewHighLights from "./sections/ReviewHighLights";
import RecentReviews from "./sections/RecentReviews";

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      <DateRangeLabel />
      <KpiCards />
      <AnalyticsCharts />
      <ReviewHighLights />
      <RecentReviews />
    </div>
  );
}
