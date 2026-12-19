"use client";

import { sentimentData } from "@/data/analytics-page";
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  ResponsiveContainer,
} from "recharts";

export default function SentimentOverTimeChart() {
  return (
    <div className="h-45 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={sentimentData}
          margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid stroke="#e8e8f0" vertical={false} />

          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: "#626276" }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            domain={[0, 100]}
            ticks={[0, 20, 40, 60, 80, 100]}
            tickFormatter={(value) => `${value}%`}
            tick={{ fontSize: 10, fill: "#626276" }}
            axisLine={false}
            tickLine={false}
            width={35}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="positive"
            stroke="#16b34c"
            strokeWidth={2}
            dot={{ r: 2.5 }}
            activeDot={{ r: 5 }}
          />

          <Line
            type="monotone"
            dataKey="neutral"
            stroke="#9295a9"
            strokeWidth={1.7}
            dot={{ r: 2 }}
          />

          <Line
            type="monotone"
            dataKey="negative"
            stroke="#f05b70"
            strokeWidth={1.7}
            dot={{ r: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
