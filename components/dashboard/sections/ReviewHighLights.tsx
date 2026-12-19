import DashboardCard from "../cards/DashboardCard";
import KeywordInsights from "../KeywordInsights";
import TopInsights from "../TopInsights";
import { Lightbulb, Star } from "lucide-react";
import { insights, reviewKeywords } from "@/data/dashboard-page";

export default function ReviewHighLights() {
  return (
    <div className="grid grid-cols-2 gap-5 w-full min-w-0">
      <DashboardCard
        label="Top keywords"
        value="most mentioned topics in reviews."
        icon={Star}
        iconColor="text-amber-600"
        iconBgColor="fill-amber-500"
        badge="View All"
      >
        <KeywordInsights keyword={reviewKeywords} />
      </DashboardCard>
      <DashboardCard
        label="Key insights"
        value="most mentioned topics in reviews."
        icon={Lightbulb}
        iconColor="text-violet-600"
        iconBgColor="fill-violet-500"
        badge="AI Powered"
      >
        <TopInsights insight={insights} />
      </DashboardCard>
    </div>
  );
}
