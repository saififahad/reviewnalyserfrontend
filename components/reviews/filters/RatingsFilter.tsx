"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ratings = [
  { label: "All", value: "all" },
  { label: "5 Stars", value: "5" },
  { label: "4 Stars", value: "4" },
  { label: "3 Stars", value: "3" },
  { label: "2 Stars", value: "2" },
  { label: "1 Star", value: "1" },
];

export default function RatingFilter() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      {/* Label */}
      <label className="mb-2 block text-xs font-semibold text-gray-700">
        Ratings
      </label>
      {/* Select */}
      <Select defaultValue="all" items={ratings}>
        <SelectTrigger className="rounded-[10px] h-9 w-full border border-gray-200 bg-white px-3 text-sm font-normal shadow-none hover:bg-gray-50">
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          alignItemWithTrigger={false}
          className="border border-gray-200 bg-white shadow-lg"
        >
          <SelectGroup>
            {ratings.map((rating) => (
              <SelectItem
                key={rating.value}
                value={rating.value}
                className="cursor-pointer text-sm"
              >
                {rating.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
