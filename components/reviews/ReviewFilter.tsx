import {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Select,
} from "../ui/select";
import { Star, Smile, MessageCircle } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

const Filters = [
  {
    label: "Source",
    icon: FcGoogle,
    placeholder: "All Sources",
    options: ["All Sources", "Google", "Yelp"],
    iconColor: "text-green-500",
    defaultValue: "All Sources",
  },
  {
    label: "Ratings",
    icon: Star,
    placeholder: "All Ratings",
    options: ["All Ratings", "5 Stars", "4-5 Stars", "3 Stars", "1-2 Stars"],
    iconColor: "text-amber-400",
    defaultValue: "All Ratings",
  },
  {
    label: "Sentiment",
    icon: Smile,
    placeholder: "All Sentiments",
    options: ["All Sentiments", "Positive", "Neutral", "Negative"],
    iconColor: "text-green-500",
    defaultValue: "All Sentiments",
  },
  {
    label: "Reply Status",
    icon: MessageCircle,
    placeholder: "All Reply Statuses",
    options: ["All Reply Statuses", "Replied", "Not Replied"],
    iconColor: "text-blue-500",
    defaultValue: "All Reply Statuses",
  },
];

export default function ReviewFilter() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Filters.map((filter) => {
        const Icon = filter.icon;
        return (
          <div className="space-y-2" key={filter.label}>
            <label className="text-sm font-semibold text-slate-800 mb-2 block">
              {filter.label}
            </label>
            <Select defaultValue={filter.defaultValue}>
              <SelectTrigger className="h-10 w-full rounded-lg border-slate-200 bg-white">
                <span className="flex items-center gap-3">
                  <Icon className={`h-5 w-5 ${filter.iconColor}`} />
                  <SelectValue placeholder={filter.placeholder} />
                </span>
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {filter.options.map((option) => {
                  return (
                    <SelectItem value={option} key={option}>
                      {option}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        );
      })}
    </div>
  );
}
