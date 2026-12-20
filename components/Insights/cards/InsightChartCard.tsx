import { ChartCardProps } from "@/types/ai-insights";
import { Card } from "../../ui/card";

export default function InsightChartCard({
  label,
  value,
  icon: Icon,
  iconColor,
  children,
}: ChartCardProps) {
  return (
    <div>
      <Card className="rounded-xl shadow-sm p-4">
        <div className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-violet-50`}>
              <Icon size={22} className={`h-6 w-6  ${iconColor}`} />
            </div>
            {/* <Icon className={`h-6 w-6 text-indigo-600 ${iconColor}`} /> */}
            <h3 className="text-base font-bold text-slate-900">{label}</h3>
          </div>
          <p className="text-sm text-slate-600">{value}</p>
        </div>
        <div className="pt-0">{children}</div>
      </Card>
    </div>
  );
}
