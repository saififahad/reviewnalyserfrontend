import { SettingsCardProps } from "@/types/settings";
import { Card } from "../../ui/card";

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
      <Card
        className={`rounded-xl shoadow-sm p-4 ${fullHeight ? "h-full" : ""}`}
      >
        <div
          className={`flex ${
            layout === "horizontal"
              ? "flex-row items-center justify-between"
              : "flex-col gap-5"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-violet-50`}>
              <Icon size={22} className="h-6 w-6 text-violet-600" />
            </div>
            <div>
              <h3 className="text-base font-bold">{label}</h3>
              <p className="text-sm text-gray-600">{value}</p>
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
