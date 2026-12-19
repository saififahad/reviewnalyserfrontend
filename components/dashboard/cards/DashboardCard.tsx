import { Card } from "@/components/ui/card";
import { DashboardCardProps } from "@/types/dashboard";
import { ArrowRight, Sparkles } from "lucide-react";

export default function DashboardCard({
  icon: Icon,
  label,
  value,
  iconBgColor,
  iconColor,
  badge,
  children,
}: DashboardCardProps) {
  return (
    <Card className="rounded-xl shadow-sm p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 mb-1">
          <div className={`p-2 rounded-lg ${iconBgColor}`}>
            <Icon size={22} className={`${iconColor}`} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{label}</h2>
            <p className="text-sm text-gray-500 mt-1">{value}</p>
          </div>
        </div>
        {badge &&
          (badge === "View All" ? (
            <button className="flex items-center gap-1 text-sm font-medium text-blue-600">
              View All <ArrowRight size={16} />
            </button>
          ) : (
            <span className="flex items-center gap-1 rounded-md bg-purple-50 px-2 py-1 text-xs font-semibold text-purple-600">
              <Sparkles size={13} />
              AI Powered
            </span>
          ))}
      </div>
      <div>{children}</div>
    </Card>
  );
}
