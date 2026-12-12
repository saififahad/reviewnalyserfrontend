import { SettingsCardProps } from "@/types/settings";
import { Card } from "../ui/card";

export default function SettingsCard({
  label,
  value,
  icon: Icon,
  layout,
  fullHeight = false,
  children,
}: SettingsCardProps) {
  return (
    <div className={fullHeight ? "h-full" : ""}>
      <Card className={`rounded-xl p-4 ${fullHeight ? "h-full" : ""}`}>
        <div
          className={`flex ${
            layout === "horizontal"
              ? "flex-row items-center justify-between"
              : "flex-col gap-5"
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon className="h-5 w-5 text-violet-600" />
            <div>
              <h3 className="font-semibold">{label}</h3>
              <p className="text-xs text-gray-600">{value}</p>
            </div>
          </div>
          <div className={layout === "horizontal" ? "w-1/2" : "w-full"}>
            {children}
          </div>
        </div>
      </Card>
    </div>
  );
}
