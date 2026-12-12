import { InsightItem } from "@/types/ai-insights";

export const strengths: InsightItem[] = [
  {
    title: "Great coffee quality and taste",
    description: "Mentioned in 72 reviews",
  },
  {
    title: "Friendly and helpful staff",
    description: "Mentioned in 61 reviews",
  },
];
export const complaints: InsightItem[] = [
  {
    title: "Long wait time during busy hours",
    description: "Waited almost 20 minutes for my order.",
  },
  {
    title: "Prices are slightly expensive",
    description: "Coffee tastes great, but it's a bit overpriced.",
  },
];
export const actions: InsightItem[] = [
  {
    title: "Reduce customer wait time",
    description: "Add staff during peak hours.",
    priority: "High",
  },
  {
    title: "Review and optimize pricing",
    description: "Introduce combo deals and special discounts.",
    priority: "Medium",
  },
];

export const keywordFrequencyData = [
  { keyword: "service", count: 184 },
  { keyword: "wait time", count: 129 },
  { keyword: "coffee", count: 118 },
  { keyword: "price", count: 96 },
  { keyword: "cleanliness", count: 72 },
];

export const sentimentData = [
  { name: "Positive", value: 72, reviews: 899, color: "#22c55e" },
  { name: "Neutral", value: 18, reviews: 224, color: "#dcdced" },
  { name: "Negative", value: 10, reviews: 125, color: "#f15b72" },
];

export const totalReviews = 1248;

export const insightHistoryData = [
  {
    id: 1,
    period: "Last 30 days",
    generatedOn: "Nov 27, 2026, 10:24 AM",
    reviewsAnalyzed: "1,248",
  },
  {
    id: 2,
    period: "Last 90 days",
    generatedOn: "Oct 28, 2026, 09:17 AM",
    reviewsAnalyzed: "3,642",
  },
  {
    id: 3,
    period: "This year (2026)",
    generatedOn: "Jan 01, 2026, 11:03 AM",
    reviewsAnalyzed: "9,876",
  },
];
