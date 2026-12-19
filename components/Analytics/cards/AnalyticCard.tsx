import { Card } from "../../ui/card";
import { AnalyticsCardProps } from "@/types/ai-analytics";

export default function AnalyticsCard({
  title,
  icon: Icon,
  legend,
  children,
}: AnalyticsCardProps) {
  return (
    <Card className={`rounded-xl shadow-sm p-4 h-full`}>
      <div className="flex items-center justify-between gap-3 mb-1">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-violet-50`}>
            <Icon size={22} className="text-violet-600" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900">{title}</h2>
          </div>
        </div>
        {legend && (
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium">
            {legend}
          </div>
        )}
      </div>
      {children}
    </Card>
  );
}
