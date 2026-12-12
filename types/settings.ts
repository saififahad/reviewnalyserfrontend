import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export type SettingsCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  layout?: "vertical" | "horizontal";
  fullHeight?: boolean;
  children: ReactNode;
};

export type ReplyToneCardData = {
  id: string;
  tone: string;
  description: string;
  icon: LucideIcon;
};
