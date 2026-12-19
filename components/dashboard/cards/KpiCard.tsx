import { Card } from "@/components/ui/card";
import { KpiCardProps } from "@/types/dashboard";

export default function KpiCard({
  title,
  subtitle,
  value,
  icon: Icon,
  iconColor,
  iconBg,
}: KpiCardProps) {
  return (
    <Card className="rounded-xl shadow-sm p-4">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">{title}</p>
          <div className={`rounded-xl p-3 ${iconBg}`}>
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>
        </div>
        <h2 className="mt-2 text-3xl font-medium">{value}</h2>
        <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
      </div>
    </Card>
  );
}
