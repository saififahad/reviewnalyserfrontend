import { Clock, MessagesCircle, Star } from "lucide-react";
import KpiCard from "./KpiCard";

const analyticsCardData = [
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

export default function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {analyticsCardData.map((data) => {
        const Icon = data.icon;
        return (
          <KpiCard
            key={data.id}
            id={data.id}
            label={data.label}
            value={data.value}
            subtitle={data.subtitle}
            icon={Icon}
            iconColor={data.iconColor}
            iconBgColor={data.iconBgColor}
          />
        );
      })}
    </div>
  );
}
