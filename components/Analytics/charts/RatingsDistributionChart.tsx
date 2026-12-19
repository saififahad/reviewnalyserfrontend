"use client";

import { ratingData } from "@/data/analytics-page";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function RatingsDistributionChart() {
  return (
    <div className="h-[160px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={ratingData} barGap={4}>
          <CartesianGrid stroke="#e8e8f0" vertical={false} />

          <XAxis
            dataKey="rating"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />

          <Tooltip />

          <Bar dataKey="google" fill="#6545e9" radius={[4, 4, 0, 0]} />

          <Bar dataKey="yelp" fill="#b9aafa" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
