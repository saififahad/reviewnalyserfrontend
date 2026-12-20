import { Store, CalendarDays, ChevronDown, RefreshCw } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const filters = [
  {
    label: "business selector",
    icon: Store,
    options: ["All Businesses", "ABC Restaurant", "XYZ Store", "My Business"],
    placeholder: "Select business",
    defaultValue: "Starbucks Coffee",
  },
  {
    label: "date range",
    icon: CalendarDays,
    options: [
      "Last 7 Days",
      "Last 30 Days",
      "Last 90 Days",
      "This Year",
      "All Time",
    ],
    placeholder: "Select date range",
    defaultValue: "Last 7 Days",
  },
];

export function TopbarFilters() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {filters.map((filter) => {
        const Icon = filter.icon;
        return (
          <div className="relative w-45 shrink-0" key={filter.label}>
            <Icon
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <Select defaultValue={filter.defaultValue}>
              <SelectTrigger className="h-10 w-full appearance-none rounded-lg border border-gray-200 bg-white pl-9 pr-9 text-sm text-gray-700 outline-none focus:border-blue-500 [&>svg]:hidden">
                <SelectValue placeholder={filter.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {filter.options.map((option) => {
                  return (
                    <SelectItem value={option} key={option}>
                      {option}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        );
      })}
    </div>
  );
}

export function SyncButton() {
  return (
    <div>
      <button
        type="button"
        className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-medium text-white transition hover:bg-violet-700 disabled:opacity-70"
      >
        <RefreshCw size={16} />
      </button>
    </div>
  );
}
