"use-client";

import KpiCards from "./cards/KpiCards";
import KeywordTrend from "./sections/KeywordTrend";
import RatingDistribution from "./sections/RatingDistribution";
import ResponseMatrics from "./sections/ResponseMatrics";
import ReviewTrends from "./sections/ReviewTrends";
import SentimentOverTime from "./sections/SentimentOverTime";

export default function AnalyticsPage() {
  return (
    <div className="space-y-5">
      <KpiCards />
      <div>
        <SentimentOverTime />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <RatingDistribution />
        <ReviewTrends />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <KeywordTrend />
        <ResponseMatrics />
      </div>
    </div>
  );
}
