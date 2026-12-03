import { Smile, Star, Tag, X } from "lucide-react";

export default function ActiveFilters() {
  return (
    <div>
      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-lg bg-violet-50 px-3 py-2 text-sm font-medium text-slate-600">
            Active Filters:
          </span>
          {/* Google */}
          <div className="flex items-center gap-2 rounded-lg border border-violet-100 bg-white px-3 py-1.5">
            <span className="text-lg font-bold text-blue-500">G</span>
            <span className="text-sm font-medium text-slate-700">Google</span>
            <X className="h-4 w-4 text-slate-400" />
          </div>
          {/* Rating */}
          <div className="flex items-center gap-2 rounded-lg border border-violet-100  bg-violet-50/50 px-3 py-1.5">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-slate-700">
              4-5 Stars
            </span>
            <X className="h-4 w-4 text-slate-400" />
          </div>
          {/* Sentiment */}
          <div className="flex items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-1.5">
            <Smile className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium text-slate-700">Positive</span>
            <X className="h-4 w-4 text-slate-400" />
          </div>
          {/* Topic */}
          <div className="flex items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-1.5">
            <Tag className="h-4 w-4 text-violet-500" />
            <span className="text-sm font-medium text-slate-700">Service</span>
            <X className="h-4 w-4 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
