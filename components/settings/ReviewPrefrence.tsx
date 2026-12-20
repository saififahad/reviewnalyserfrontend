import { Bell, ChartNoAxesColumnIncreasing, Layers } from "lucide-react";
import SentimentThreshold from "./SentimentThreshold";
import SettingsCard from "./cards/SettingsCard";
import AutoAnalyzeReviews from "./AutoAnalyzeReviews";
import Notifications from "./Notifications";

export default function ReviewPrefrence() {
  return (
    <div className="grid grid-cols-2 gap-5 items-stretch">
      <div className="h-full">
        <SettingsCard
          label="Sentiment Threshold"
          value="Set rating threshold to classify review sentiment"
          icon={ChartNoAxesColumnIncreasing}
          fullHeight={true}
        >
          <SentimentThreshold />
        </SettingsCard>
      </div>
      <div className="flex flex-col gap-5">
        <SettingsCard
          label="Auto analyze new reviews"
          icon={Layers}
          value="Automatically analyze and tag new reviews using AI."
          layout="horizontal"
        >
          <AutoAnalyzeReviews />
        </SettingsCard>
        <SettingsCard
          label="Notifications"
          icon={Bell}
          value="Choose what updates you want to recieve"
          layout="vertical"
        >
          <Notifications />
        </SettingsCard>
      </div>
    </div>
  );
}
