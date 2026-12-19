import DashboardCard from "../cards/DashboardCard";
import RecentReviewsTable from "../RecentReviewsTable";
import { MessageSquare } from "lucide-react";

export default function RecentReviews() {
  return (
    <div>
      <DashboardCard
        label="Recent Reviews"
        value="Latest customer reviews from your connected buninesses"
        icon={MessageSquare}
        iconColor="text-violet-600"
        iconBgColor="bg-violet-50"
        badge="View All"
      >
        <RecentReviewsTable />
      </DashboardCard>
    </div>
  );
}
