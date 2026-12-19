"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { keywordFrequencyData } from "@/data/insights-page";

export default function KeywordFrequencyChart() {
  return (
    <div className="h-47.5 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={keywordFrequencyData}
          layout="vertical"
          margin={{ top: 0, right: 25, left: 0, bottom: 0 }}
          barSize={16}
        >
          <CartesianGrid horizontal={false} vertical={false} />
          <XAxis
            type="number"
            domain={[0, 200]}
            ticks={[0, 25, 50, 75, 100, 125, 150, 175, 200]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 11 }}
          />
          <YAxis
            type="category"
            dataKey="keyword"
            width={88}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#0f172a", fontSize: 12, fontWeight: 500 }}
          />
          <Bar
            dataKey="count"
            fill="#4f35e8"
            radius={[0, 5, 5, 0]}
            background={{ fill: "#eeedf5", radius: 5 }}
            label={{
              position: "right",
              fill: "#0f172a",
              fontSize: 12,
              fontWeight: 600,
            }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
