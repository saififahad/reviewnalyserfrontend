"use client";

import { weeklyData } from "@/data/analytics-page";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function ReviewsPerWeekChart() {
  return (
    <div>
      <div className="h-[160px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyData}>
            <CartesianGrid stroke="#e8e8f0" vertical={false} />

            <XAxis
              dataKey="date"
              tick={{ fontSize: 9 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              width={30}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="positive"
              stackId="1"
              stroke="#16b34c"
              fill="#22c55e"
              fillOpacity={0.35}
            />

            <Area
              type="monotone"
              dataKey="neutral"
              stackId="1"
              stroke="#9295a9"
              fill="#a3a3b5"
              fillOpacity={0.45}
            />

            <Area
              type="monotone"
              dataKey="negative"
              stackId="1"
              stroke="#f05b70"
              fill="#f87171"
              fillOpacity={0.35}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
