"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const replyStatuses = [
  { label: "All Replies", value: "all" },
  { label: "Replied", value: "replied" },
  { label: "Not Replied", value: "not_replied" },
  { label: "AI Suggested", value: "ai_suggested" },
];

export default function RatingFilter() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      {/* Label */}
      <label className="mb-2 block text-xs font-semibold text-gray-700">
        Status
      </label>
      {/* Select */}
      <Select defaultValue="all" items={replyStatuses}>
        <SelectTrigger className="rounded-[10px] h-9 w-full border border-gray-200 bg-white px-3 text-sm font-normal shadow-none hover:bg-gray-50">
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          alignItemWithTrigger={false}
          className="border border-gray-200 bg-white shadow-lg"
        >
          <SelectGroup>
            {replyStatuses.map((reply) => (
              <SelectItem
                key={reply.value}
                value={reply.value}
                className="cursor-pointer text-sm"
              >
                {reply.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
