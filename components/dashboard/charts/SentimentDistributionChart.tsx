"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { PieChart as PieChartIcon } from "lucide-react";
import { sentimentDistributionData } from "@/app/mock_data";

type CustomizedLabelProps = {
  cx?: number;
  cy?: number;
  midAngle?: number;
  outerRadius?: number;
  percent?: number;
};

const renderCustomizedLabel = ({
  cx = 0,
  cy = 0,
  midAngle = 0,
  outerRadius = 0,
  percent = 0,
}: CustomizedLabelProps) => {
  const RADIAN = Math.PI / 180;

  // Position label inside each slice
  const radius = outerRadius * 0.62;

  const x = cx + radius * Math.cos(-midAngle * RADIAN);

  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#FFFFFF"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={15}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function SentimentDistributionChart() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_0.8fr] items-center gap-4">
      {/* Pie Chart */}
      <div className="w-full h-65">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={sentimentDistributionData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius="90%"
              startAngle={90}
              endAngle={-270}
              label={renderCustomizedLabel}
              labelLine={false}
              stroke="none"
            >
              {sentimentDistributionData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip formatter={(value, name) => [`${value}%`, name]} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="flex flex-col gap-5">
        {sentimentDistributionData.map((item) => (
          <div key={item.name} className="flex items-center gap-3">
            <div
              className="w-3 h-3 rounded-full shrink-0"
              style={{
                backgroundColor: item.color,
              }}
            />

            <div>
              <p className="text-sm font-medium text-gray-800">{item.name}</p>

              <p className="text-sm text-gray-500">({item.value}%)</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
