import { Checkbox } from "../ui/checkbox";

export default function Notifications() {
  return (
    <div className="space-y-4">
      <label className="flex cursor-pointer items-start gap-3">
        <Checkbox defaultChecked />
        <div>
          <p className="text-sm font-semibold">
            Email me weekly insight summary
          </p>
          <p className="text-xs text-gray-600">
            A summary of key trends, sentiment, and recommendations.
          </p>
        </div>
      </label>
      <div className="border-t" />
      <label className="flex cursor-pointer items-start gap-3">
        <Checkbox defaultChecked />
        <div>
          <p className="text-sm font-semibold">
            Alert me when negative reviews spike
          </p>
          <p className="text-xs text-gray-600">
            Get notified when negative reviews increase suddenly.
          </p>
        </div>
      </label>
    </div>
  );
}
