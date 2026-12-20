"use client";
import { ChartNoAxesColumnIncreasing, PieChart } from "lucide-react";

import KeywordFrequencyChart from "./charts/KeywordFrequencyChart";
import InsightChartCard from "./cards/InsightChartCard";
import SentimentBreakDownChart from "./charts/SentimentBreakDownChart";

export default function InsightChartSection() {
  return (
    <div className="grid grid-cols-2 gap-5">
      <InsightChartCard
        label="Keyword Frequency"
        icon={ChartNoAxesColumnIncreasing}
        value="Top mentioned keywords in reviews"
        iconColor="text-violet-600"
      >
        <KeywordFrequencyChart />
      </InsightChartCard>
      <InsightChartCard
        label="Sentiment Breakdown"
        icon={PieChart}
        value="Overall Customer Sentiments"
        iconColor="text-violet-600"
      >
        <SentimentBreakDownChart />
      </InsightChartCard>
    </div>
  );
}
