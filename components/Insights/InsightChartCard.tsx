import { ChartCardProps } from "@/types/ai-insights";
import { Card, CardContent, CardHeader } from "../ui/card";

export default function InsightChartCard({
  label,
  value,
  icon: Icon,
  iconColor,
  children,
}: ChartCardProps) {
  return (
    <div>
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <div className="flex items-center gap-3">
            <Icon className={`h-6 w-6 text-indigo-600 ${iconColor}`} />
            <h3 className="text-base font-bold text-slate-900">{label}</h3>
          </div>
          <p className="text-xs text-slate-600">{value}</p>
        </CardHeader>
        <CardContent className="pt-0">{children}</CardContent>
      </Card>
    </div>
  );
}
