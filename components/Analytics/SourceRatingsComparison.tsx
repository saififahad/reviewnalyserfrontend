import { Card, CardContent } from "../ui/card";
import { ChartNoAxesColumnIncreasing } from "lucide-react";

export default function SourceRatingsComparison() {
  return (
    <Card className="mb-3 rounded-xl border-[#e9e6f4] shadow-sm">
      <CardContent className="p-3.5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <ChartNoAxesColumnIncreasing
              size={21}
              className="text-violet-600"
            />
            Google vs Yelp Rating Distribution
          </h2>
          <div className="flex gap-4 text-[11px] font-medium">
            <span className="flex items-center gap-1.5">
              <i className="h-3 w-3 rounded bg-violet-500" />
              Google (347)
            </span>
            <span className="flex items-center gap-1.5">
              <i className="h-3 w-3 rounded bg-violet-300" />
              Yelp (238)
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
