import { ReplyToneOptions } from "@/data/settings-page";
import { Card } from "../ui/card";

export default function ReplytoneCard() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {ReplyToneOptions.map((item) => {
        const Icon = item.icon;
        return (
          <Card className="rounded-xl p-4" key={item.id}>
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5 text-violet-600" />
              <div>
                <h3 className="font-semibold">{item.tone}</h3>
                <p className="text-xs text-gray-600">{item.description}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
