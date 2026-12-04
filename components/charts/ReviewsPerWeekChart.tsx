import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const weeklyData = [
  { date: "Aug 4", positive: 110, neutral: 48, negative: 20 },
  { date: "Aug 11", positive: 115, neutral: 45, negative: 22 },
  { date: "Aug 18", positive: 145, neutral: 48, negative: 20 },
  { date: "Aug 25", positive: 130, neutral: 45, negative: 22 },
  { date: "Sep 1", positive: 155, neutral: 50, negative: 18 },
  { date: "Sep 8", positive: 145, neutral: 48, negative: 20 },
  { date: "Sep 15", positive: 165, neutral: 45, negative: 25 },
  { date: "Sep 22", positive: 155, neutral: 48, negative: 22 },
  { date: "Sep 29", positive: 180, neutral: 52, negative: 25 },
  { date: "Oct 6", positive: 165, neutral: 48, negative: 20 },
  { date: "Oct 13", positive: 205, neutral: 55, negative: 30 },
  { date: "Oct 20", positive: 180, neutral: 50, negative: 25 },
  { date: "Oct 27", positive: 210, neutral: 55, negative: 28 },
];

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
