import { ReactNode } from "react";
import { Card, CardContent } from "../ui/card";
import { LucideIcon } from "lucide-react";

type AnalyticsCardProps = {
  title: string;
  icon: LucideIcon;
  legend?: ReactNode;
  className?: string;
  children: ReactNode;
};

export default function AnalyticsCard({
  title,
  icon: Icon,
  legend,
  className,
  children,
}: AnalyticsCardProps) {
  return (
    <div>
      <Card className="mb-3 rounded-xl border-[#e9e6f4] shadow-sm">
        <CardContent className="p-3.5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-extrabold">
              <Icon size={21} className="text-violet-600" />
              {title}
            </h2>
            {legend && (
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium">
                {legend}
              </div>
            )}
          </div>
          {children}
        </CardContent>
      </Card>
    </div>
  );
}
