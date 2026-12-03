import { Button } from "../ui/button";
import { Check, Filter } from "lucide-react";

export default function ReviewFiltersHeader() {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50">
            <Filter className="h-5 w-5 text-violet-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
            <p className="text-sm text-slate-500">
              Narrow down reviews to find specific insights
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-9 rounded-lg">
            Clear All
          </Button>

          <Button className="h-9 rounded-lg bg-violet-600 hover:bg-violet-700">
            <Check className="mr-2 h-4 w-4" />
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
}
