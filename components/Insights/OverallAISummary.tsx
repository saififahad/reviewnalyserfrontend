import { Sparkles, Clock3, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function OverallAISummary() {
  return (
    <Card className="rounded-xl border border-slate-200 shadow-sm p-0">
      <CardContent className="flex items-center gap-5 px-4 py-3">
        {/* AI Icon */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-indigo-100">
          <Sparkles className="h-8 w-8 text-indigo-700" />
        </div>
        {/* Summary Content */}
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold text-slate-900">
            Overall AI Summary
          </h3>
          <p className="mt-1 text-sm leading-5 text-slate-700">
            Customers are generally happy with Sunrise Café, especially the
            coffee quality, friendly staff, and cozy ambience. However, there
            are recurring concerns about wait time during peak hours and the
            pricing of some items.
          </p>
        </div>
        {/* Actions */}
        <div className="flex shrink-0 flex-col items-center justify-center gap-2 border-l border-slate-200 pl-7">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <Clock3 className="h-4 w-4" />
            <span>Generated 2 hours ago</span>
          </div>

          <Button className="gap-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg h-10">
            <RefreshCw className="h-4 w-4" />
            Regenerate Insights
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
