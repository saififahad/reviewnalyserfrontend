"use client";

import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  ResponsiveContainer,
} from "recharts";

const sentimentData = [
  { date: "Aug 4", positive: 52, neutral: 20, negative: 9 },
  { date: "Aug 11", positive: 59, neutral: 20, negative: 9 },
  { date: "Aug 18", positive: 55, neutral: 19, negative: 11 },
  { date: "Aug 25", positive: 60, neutral: 18, negative: 9 },
  { date: "Sep 1", positive: 66, neutral: 21, negative: 8 },
  { date: "Sep 8", positive: 63, neutral: 20, negative: 11 },
  { date: "Sep 15", positive: 72, neutral: 18, negative: 10 },
  { date: "Sep 22", positive: 68, neutral: 19, negative: 10 },
  { date: "Sep 29", positive: 70, neutral: 21, negative: 9 },
  { date: "Oct 6", positive: 73, neutral: 20, negative: 11 },
  { date: "Oct 13", positive: 73, neutral: 19, negative: 10 },
  { date: "Oct 20", positive: 78, neutral: 20, negative: 9 },
  { date: "Oct 27", positive: 82, neutral: 20, negative: 10 },
];

export default function SentimentOverTime() {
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
