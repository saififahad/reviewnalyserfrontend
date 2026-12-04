import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const ratingData = [
  { rating: "1 ⭐", google: 36, yelp: 22 },
  { rating: "2 ⭐", google: 48, yelp: 35 },
  { rating: "3 ⭐", google: 102, yelp: 59 },
  { rating: "4 ⭐", google: 238, yelp: 112 },
  { rating: "5 ⭐", google: 319, yelp: 177 },
];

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
