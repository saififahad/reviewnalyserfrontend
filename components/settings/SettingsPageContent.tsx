import { Globe, MessageSquare, Sparkles } from "lucide-react";
import { Card } from "../ui/card";
import SettingsCard from "./cards/SettingsCard";
import ReplytoneCard from "./ReplytoneCard";
import ReplyLanguage from "./ReplyLanguage";
import ReviewPrefrence from "./ReviewPrefrence";
import SaveChanges from "./SaveChanges";

export default function SettingsPageContent() {
  return (
    <div className="space-y-5">
      {/* Heading */}
      <Card className="rounded-xl p-4">
        <div className="flex items-start gap-3 py-2">
          <Sparkles className="mt-1 h-8 w-8 text-violet-600" />
          <div>
            <h2 className="text-xl font-bold">AI Preferences</h2>
            <p className="text-sm text-gray-600">
              Customize how AI analyzes reviews and generates responses for your
              business
            </p>
          </div>
        </div>
      </Card>
      {/* Reply tone */}
      <SettingsCard
        label="Reply Tone"
        value="Choose the default tone for AI-generated replies"
        icon={MessageSquare}
        layout="vertical"
      >
        <ReplytoneCard />
      </SettingsCard>
      {/* Rely language */}
      <SettingsCard
        label="Reply Language"
        value="Select the language for AI generated replies"
        icon={Globe}
        layout="horizontal"
      >
        <ReplyLanguage />
      </SettingsCard>
      <ReviewPrefrence />
      <SaveChanges />
    </div>
  );
}
