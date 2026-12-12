import { ReplyToneCardData } from "@/types/settings";
import { BriefcaseBusiness, Smile, Zap } from "lucide-react";

export const ReplyToneOptions: ReplyToneCardData[] = [
  {
    id: "formal",
    tone: "Formal",
    description: "Professional, polite, and business-appropriate.",
    icon: BriefcaseBusiness,
  },
  {
    id: "friendly",
    tone: "Friendly",
    description: "Warm, conversational, and customer-focused.",
    icon: Smile,
  },
  {
    id: "short-direct",
    tone: "Short & Direct",
    description: "Brief, clear, and to the point.",
    icon: Zap,
  },
];
