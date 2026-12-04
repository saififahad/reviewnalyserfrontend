"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const sentiments = [
  { label: "All Sentiments", value: "all" },
  { label: "Positive", value: "positive" },
  { label: "Neutral", value: "neutral" },
  { label: "Negative", value: "negative" },
];

export default function RatingFilter() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      {/* Label */}
      <label className="mb-2 block text-xs font-semibold text-gray-700">
        Sentiments
      </label>
      {/* Select */}
      <Select defaultValue="all" items={sentiments}>
        <SelectTrigger className="rounded-[10px] h-9 w-full border border-gray-200 bg-white px-3 text-sm font-normal shadow-none hover:bg-gray-50">
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          alignItemWithTrigger={false}
          className="border border-gray-200 bg-white shadow-lg"
        >
          <SelectGroup>
            {sentiments.map((sentiment) => (
              <SelectItem
                key={sentiment.value}
                value={sentiment.value}
                className="cursor-pointer text-sm"
              >
                {sentiment.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
