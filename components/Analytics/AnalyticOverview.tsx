"use client";

import {
  ChartNoAxesColumnIncreasing,
  MessageCircle,
  PieChart,
  Tag,
  TrendingUp,
} from "lucide-react";
import AnalyticsCard from "./AnalyticCard";
import SentimentOverTime from "../charts/SentimentOverTimeChart";
import ChartLegends from "./ChartLegends";
import RatingsDistributionChart from "../charts/RatingsDistributionChart";
import ReviewsPerWeekChart from "../charts/ReviewsPerWeekChart";
import KeywordTrendTable from "./KeywordTrendTable";
import ResponseMatrics from "./ResponseMatrics";

export default function AnalyticOverview() {
  return (
    <div className="space-y-5">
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
          <SentimentOverTime />
        </AnalyticsCard>
      </div>
      <div className="grid grid-cols-2 gap-4">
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
      <div className="grid grid-cols-2 gap-4">
        <AnalyticsCard title={"Keyword Trends"} icon={Tag}>
          <KeywordTrendTable />
        </AnalyticsCard>
        <AnalyticsCard title={"Response Metrics"} icon={MessageCircle}>
          <ResponseMatrics />
        </AnalyticsCard>
      </div>
    </div>
  );
}
