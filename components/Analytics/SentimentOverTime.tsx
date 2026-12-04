import { TrendingUp } from "lucide-react";
import SentimentOverTime from "../charts/SentimentOverTimeChart";
import { Card, CardContent } from "../ui/card";
export default function SentimentPeriod() {
  return (
    <div>
      <Card className="mb-3 rounded-xl border-[#e9e6f4] shadow-sm">
        <CardContent className="p-3.5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-extrabold">
              <TrendingUp size={21} className="text-violet-600" />
              Sentiment Over Time
            </h2>

            <div className="flex gap-4 text-[11px] font-medium">
              <span className="flex items-center gap-1.5">
                <i className="h-2 w-2 rounded-full bg-green-500" />
                Positive
              </span>
              <span className="flex items-center gap-1.5">
                <i className="h-2 w-2 rounded-full bg-gray-400" />
                Neutral
              </span>
              <span className="flex items-center gap-1.5">
                <i className="h-2 w-2 rounded-full bg-rose-500" />
                Negative
              </span>
            </div>
          </div>
          <SentimentOverTime />
        </CardContent>
      </Card>
    </div>
  );
}
