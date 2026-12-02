import { Sparkles } from "lucide-react";

export default function ActionButtons() {
  return (
    <div className="space-y-2">
      <button className="flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-700">
        <Sparkles size={17} />
        Analyze Selected (3)
      </button>

      <button className="text-sm font-semibold text-violet-700 hover:text-violet-900">
        Clear filters
      </button>
    </div>
  );
}
