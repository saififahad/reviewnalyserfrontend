"use-client";

import { sentimentData, totalReviews } from "@/data/insights-page";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

export default function SentimentBreakDownChart() {
  return (
    <div className="flex justify-between items-center">
      <div className="relative h-47.5 w-full sm:w-[48%]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={sentimentData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={90}
              paddingAngle={2}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              label={({
                percent,
                cx,
                cy,
                midAngle,
                innerRadius,
                outerRadius,
              }) => {
                const radius = innerRadius + (outerRadius - innerRadius) * 0.72;
                const RADIAN = Math.PI / 180;
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text
                    x={x}
                    y={y}
                    fill="#ffffff"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={12}
                    fontWeight={600}
                  >
                    {`${Math.round((percent ?? 0) * 100)}%`}
                  </text>
                );
              }}
            >
              {sentimentData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Text */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-slate-900">
            {totalReviews.toLocaleString()}
          </span>
          <span className="text-xs text-slate-500">Reviews</span>
        </div>
      </div>

      {/* Custom Legend */}
      <div className="w-full space-y-3 sm:w-[52%]">
        {sentimentData.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 last:border-0 last:pb-0"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />

              <span className="text-sm font-medium text-slate-800">
                {item.name}
              </span>
            </div>

            <div className="flex items-center gap-2 whitespace-nowrap text-xs">
              <span className="font-bold text-slate-900">{item.value}%</span>

              <span className="text-slate-500">
                ({item.reviews.toLocaleString()} reviews)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
