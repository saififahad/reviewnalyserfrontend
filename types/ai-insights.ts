import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export type InsightCardProps = {
  label: string;
  icon: LucideIcon;
  items: InsightItem[];
  variant: "strength" | "complaint" | "action";
};

export type InsightItem = {
  title: string;
  description: string;
  priority?: "High" | "Medium" | "Low";
};

export type ChartCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  iconColor: string;
  children: ReactNode;
};
