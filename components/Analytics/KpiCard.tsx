import { Card, CardContent } from "../ui/card";
import type { LucideIcon } from "lucide-react";

type CardData = {
  id: number;
  label: string;
  subtitle: string;
  value: string;
  icon: LucideIcon;
  iconColor: string;
  iconBgColor: string;
};

export default function KpiCard({
  id,
  label,
  subtitle,
  value,
  icon,
  iconColor,
  iconBgColor,
}: CardData) {
  const Icon = icon;
  return (
    <div>
      <Card className="rounded-xl border border-gray-100 shadow-sm">
        <CardContent className="flex items-center justify-between gap-2 p-3">
          <div className="flex items-center gap-3">
            <div className={`rounded-xl p-3 ${iconBgColor}`}>
              <Icon className={`h-5 w-5 ${iconColor}`} />
            </div>
            <div>
              <p className="text-[15px] text-gray-500 mb-2">{label}</p>
              <div className="mt-0.5 flex items-center gap-2">
                <h3 className="text-3xl font-bold leading-none text-gray-900">
                  {value}
                  <span className="text-xs"></span>
                </h3>
                <span className="rounded-full bg-green-50 px-1.5 py-0.5 text-[9px] font-semibold text-green-600">
                  ↑ +0.18
                </span>
              </div>
              <p className="mt-1 text-[9px] text-gray-600">{subtitle}</p>
            </div>
          </div>
          <svg viewBox="0 0 40 28" className="h-7 w-9 shrink-0" fill="none">
            <path
              d="M1 23 C7 19 9 11 15 15 S24 20 29 12 S35 5 39 3"
              stroke="#22c55e"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}
