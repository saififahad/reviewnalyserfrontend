import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export type KpiCardProps = {
  title: string;
  subtitle: string;
  value: string | number;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
};

export type DashboardCardProps = {
  label: string;
  value?: string;
  icon: LucideIcon;
  iconColor: string;
  iconBgColor?: string;
  badge?: string;
  children: ReactNode;
};
