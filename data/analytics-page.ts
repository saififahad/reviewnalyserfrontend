import { Clock, MessagesCircle, Star } from "lucide-react";

export const analyticsCardData = [
  {
    id: 1,
    label: "Avg Rating",
    subtitle: "vs previous 90 days (4.32)",
    icon: Star,
    iconColor: "text-amber-500",
    iconBgColor: "bg-amber-50",
    value: "4.52",
  },
  {
    id: 2,
    label: "Reviews this period",
    subtitle: "vs previous 90 days (1023)",
    icon: MessagesCircle,
    iconColor: "text-violet-600",
    iconBgColor: "bg-violet-50",
    value: "1248",
  },
  {
    id: 3,
    label: "Reply rate",
    subtitle: "vs previous 90 days (80%)",
    icon: Star,
    iconColor: "text-violet-600",
    iconBgColor: "bg-violet-50",
    value: "86%",
  },
  {
    id: 4,
    label: "Avg reply time",
    subtitle: "vs previous 90 days (25 hours)",
    icon: Clock,
    iconColor: "text-violet-600",
    iconBgColor: "bg-violet-50",
    value: "18 hours",
  },
];

export const sentimentData = [
  { date: "Aug 4", positive: 52, neutral: 20, negative: 9 },
  { date: "Aug 11", positive: 59, neutral: 20, negative: 9 },
  { date: "Aug 18", positive: 55, neutral: 19, negative: 11 },
  { date: "Aug 25", positive: 60, neutral: 18, negative: 9 },
  { date: "Sep 1", positive: 66, neutral: 21, negative: 8 },
  { date: "Sep 8", positive: 63, neutral: 20, negative: 11 },
  { date: "Sep 15", positive: 72, neutral: 18, negative: 10 },
  { date: "Sep 22", positive: 68, neutral: 19, negative: 10 },
  { date: "Sep 29", positive: 70, neutral: 21, negative: 9 },
  { date: "Oct 6", positive: 73, neutral: 20, negative: 11 },
  { date: "Oct 13", positive: 73, neutral: 19, negative: 10 },
  { date: "Oct 20", positive: 78, neutral: 20, negative: 9 },
  { date: "Oct 27", positive: 82, neutral: 20, negative: 10 },
];

export const ratingData = [
  { rating: "1 ⭐", google: 36, yelp: 22 },
  { rating: "2 ⭐", google: 48, yelp: 35 },
  { rating: "3 ⭐", google: 102, yelp: 59 },
  { rating: "4 ⭐", google: 238, yelp: 112 },
  { rating: "5 ⭐", google: 319, yelp: 177 },
];

export const weeklyData = [
  { date: "Aug 4", positive: 110, neutral: 48, negative: 20 },
  { date: "Aug 11", positive: 115, neutral: 45, negative: 22 },
  { date: "Aug 18", positive: 145, neutral: 48, negative: 20 },
  { date: "Aug 25", positive: 130, neutral: 45, negative: 22 },
  { date: "Sep 1", positive: 155, neutral: 50, negative: 18 },
  { date: "Sep 8", positive: 145, neutral: 48, negative: 20 },
  { date: "Sep 15", positive: 165, neutral: 45, negative: 25 },
  { date: "Sep 22", positive: 155, neutral: 48, negative: 22 },
  { date: "Sep 29", positive: 180, neutral: 52, negative: 25 },
  { date: "Oct 6", positive: 165, neutral: 48, negative: 20 },
  { date: "Oct 13", positive: 205, neutral: 55, negative: 30 },
  { date: "Oct 20", positive: 180, neutral: 50, negative: 25 },
  { date: "Oct 27", positive: 210, neutral: 55, negative: 28 },
];
