import { analyticsCardData } from "@/data/analytics-page";
import KpiCard from "./KpiCard";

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
