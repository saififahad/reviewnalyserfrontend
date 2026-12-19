import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export type CardData = {
  id: number;
  label: string;
  subtitle: string;
  value: string;
  icon: LucideIcon;
  iconColor: string;
  iconBgColor: string;
};

export type AnalyticsCardProps = {
  title: string;
  icon: LucideIcon;
  legend?: ReactNode;
  children: ReactNode;
};
