import { TrendingUp } from "lucide-react";

export default function TopInsights({
  insight = [],
}: {
  insight: {
    id: number;
    title: string;
    description: string;
  }[];
}) {
  return (
    <div className="space-y-2">
      {insight.map((item) => (
        <div className="flex items-start gap-3" key={item.id}>
          <div className="rounded-full bg-green-50 p-1.5">
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-sm leading-6 text-gray-700">{item.title}</p>
        </div>
      ))}
    </div>
  );
}
