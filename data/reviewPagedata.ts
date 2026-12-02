// Filters Data
import {
  Filter,
  Star,
  Smile,
  Tag,
  MessageCircle,
  Check,
  X,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaYelp } from "react-icons/fa";

type FiltersDataType = {
  label: string;
  placeholder: string;
  options: string[];
  icon: React.ComponentType<{ className?: string }>;
};

export const FilterData: FiltersDataType[] = [
  {
    label: "Source",
    placeholder: "Google",
    options: ["Google", "Yelp"],
    icon: FcGoogle,
  },
  {
    label: "Ratings",
    placeholder: "All Ratings",
    options: ["5 Stars", "4 Stars", "3 Stars", "2 Stars", "1 Star"],
    icon: Star,
  },
  {
    label: "Sentiment",
    placeholder: "All Sentiments",
    options: ["positive", "neutral", "negative"],
    icon: Smile,
  },
  {
    label: "Reply Status",
    placeholder: "All Statuses",
    options: ["Replied", "Not Replied"],
    icon: MessageCircle,
  },
];
