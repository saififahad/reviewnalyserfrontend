import { Card, CardContent } from "@/components/ui/card";
import type { InsightCardProps } from "@/types/ai-insights";
import {
  CheckCircle2,
  TargetIcon,
  TriangleExclamationPoint,
} from "lucide-react";

export default function InsightCard({
  label,
  icon: Icon,
  items,
  variant,
}: InsightCardProps) {
  const styles = {
    strength: {
      headerBg: "bg-green-50",
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
      itemIcon: CheckCircle2,
    },
    complaint: {
      headerBg: "bg-rose-50",
      iconColor: "text-rose-600",
      iconBg: "bg-rose-50",
      itemIcon: TriangleExclamationPoint,
    },
    action: {
      headerBg: "bg-violet-50",
      iconColor: "text-violet-600",
      iconBg: "bg-violet-50",
      itemIcon: TargetIcon,
    },
  };
  const cardStyling = styles[variant];
  const ItemIcon = cardStyling.itemIcon;
  return (
    <div>
      <Card className="rounded-xl border border-slate-200 p-0 shadow-sm">
        <CardContent className="px-2 py-3">
          <div
            className={`flex items-center gap-3 rounded-lg ${cardStyling.headerBg} px-3 py-2`}
          >
            <Icon className={`h-6 w-6 ${cardStyling.iconColor}`} />
            <h3 className="text-base font-bold text-slate-900">{label}</h3>
          </div>
          <div className="mt-2">
            {items.map((item) => {
              return (
                <div
                  className="flex items-center gap-3 border-b border-slate-100 px-2 py-2"
                  key={item.title}
                >
                  <ItemIcon
                    className={`h-5 w-5 shrink-0  ${cardStyling.iconColor}`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500">{item.description}</p>
                  </div>
                  {item.priority && (
                    <span
                      className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold ${
                        item.priority === "High"
                          ? "bg-red-100 text-red-600"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.priority}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
