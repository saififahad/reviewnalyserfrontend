import { Clock3, Layers, Send, TrendingDown } from "lucide-react";

export default function ResponseMatrics() {
  return (
    <div className="mt-4 h-full">
      <div className="grid grid-cols-2 h-full">
        {/* Average Reply Time */}
        <div className="border-r h-full">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-violet-100">
              <Clock3 className="h-8 w-8 text-violet-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">
                Avg. Reply Time
              </p>
              <h3 className="text-2xl font-bold text-slate-900">18 hours</h3>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
              <TrendingDown size={13} />
              -28%
            </span>
            <span className="text-xs text-slate-500">
              vs previous 90 days (25 hours)
            </span>
          </div>
        </div>
        {/* Replies Sent */}
        <div className="pl-5">
          <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-3">
              <Send className="h-6 w-6 shrink-0 text-violet-600" />
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Replies Sent
                </p>
                <h3 className="text-xl font-bold text-slate-900">1,073</h3>
              </div>
            </div>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
              86%
            </span>
          </div>
          {/* Pending Replies */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <Layers className="h-6 w-6 shrink-0 text-violet-600" />
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Pending Replies
                </p>
                <h3 className="text-xl font-bold text-slate-900">175</h3>
              </div>
            </div>
            <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-600">
              14%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
