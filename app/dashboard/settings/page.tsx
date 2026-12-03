"use client";

import {
  Link2,
  RefreshCw,
  Sparkles,
  MessageSquare,
  BriefcaseBusiness,
  Smile,
  Zap,
  Globe,
  ChartNoAxesColumnIncreasing,
  Star,
  Layers,
  Bell,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";

export default function AIPreferences() {
  return (
    <div className="space-y-3 bg-white p-4 text-[#17152F]">
      {/* API Connections */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-[#FAF9FF] px-4 py-3">
        <div className="flex items-center gap-2 font-semibold">
          <Link2 className="h-5 w-5 text-violet-600" />
          <span className="text-sm">API Connections</span>
        </div>

        <div className="hidden h-6 border-l sm:block" />

        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="h-3 w-3 rounded-full bg-green-500" />
          SerpAPI: Connected (••••1a2b)
        </div>

        <div className="hidden h-6 border-l sm:block" />

        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="h-3 w-3 rounded-full bg-green-500" />
          Gemini: Connected
        </div>

        <Button variant="ghost" size="sm" className="text-violet-600">
          <RefreshCw className="mr-2 h-4 w-4" />
          Rotate key
        </Button>
      </div>

      {/* Heading */}
      <div className="flex items-start gap-3 py-2">
        <Sparkles className="mt-1 h-8 w-8 text-violet-600" />

        <div>
          <h2 className="text-xl font-bold">AI Preferences</h2>
          <p className="text-sm text-gray-600">
            Customize how AI analyzes reviews and generates responses for your
            business.
          </p>
        </div>
      </div>

      {/* Reply Tone */}
      <Card className="space-y-4 p-4 shadow-none">
        <div className="flex items-center gap-3">
          <MessageSquare className="h-5 w-5 text-violet-600" />
          <div>
            <h3 className="font-semibold">Reply Tone</h3>
            <p className="text-xs text-gray-600">
              Choose the default tone for AI-generated replies.
            </p>
          </div>
        </div>

        <RadioGroup
          defaultValue="friendly"
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {/* Formal */}
          <label className="flex cursor-pointer gap-3 rounded-xl border p-3 hover:bg-gray-50">
            <RadioGroupItem value="formal" className="mt-0.5" />

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <BriefcaseBusiness className="h-5 w-5" />
                Formal
              </div>
              <p className="text-sm text-gray-600">
                Professional, polite, and business-appropriate.
              </p>
            </div>
          </label>

          {/* Friendly */}
          <label className="flex cursor-pointer gap-3 rounded-xl border border-violet-600 bg-violet-50/70 p-3">
            <RadioGroupItem value="friendly" className="mt-0.5" />

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Smile className="h-5 w-5" />
                Friendly
              </div>
              <p className="text-sm text-gray-600">
                Warm, conversational, and customer-focused.
              </p>
            </div>

            <Check className="h-5 w-5 rounded-full bg-violet-600 p-0.5 text-white" />
          </label>

          {/* Short & Direct */}
          <label className="flex cursor-pointer gap-3 rounded-xl border p-3 hover:bg-gray-50">
            <RadioGroupItem value="short" className="mt-0.5" />

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Zap className="h-5 w-5" />
                Short & Direct
              </div>
              <p className="text-sm text-gray-600">
                Brief, clear, and to the point.
              </p>
            </div>
          </label>
        </RadioGroup>
      </Card>

      {/* Reply Language */}
      <Card className="flex flex-col justify-between gap-3 p-4 shadow-none sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Globe className="h-6 w-6 text-violet-600" />
          <div>
            <h3 className="font-semibold">Reply Language</h3>
            <p className="text-xs text-gray-600">
              Select the language for AI-generated replies.
            </p>
          </div>
        </div>

        <Select defaultValue="english">
          <SelectTrigger className="w-full sm:w-[45%]">
            <SelectValue placeholder="Select language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="english">English</SelectItem>
            <SelectItem value="hindi">Hindi</SelectItem>
            <SelectItem value="spanish">Spanish</SelectItem>
            <SelectItem value="french">French</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      {/* Bottom Settings */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {/* Sentiment Thresholds */}
        <Card className="space-y-5 p-4 shadow-none">
          <div className="flex items-center gap-3">
            <ChartNoAxesColumnIncreasing className="h-6 w-6 text-violet-600" />
            <div>
              <h3 className="font-semibold">Sentiment Thresholds</h3>
              <p className="text-xs text-gray-600">
                Set rating thresholds to classify review sentiment.
              </p>
            </div>
          </div>

          <div className="border-t pt-4">
            {/* Positive */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Star className="h-5 w-5 text-green-500" />
                Positive (above)
              </div>

              <div className="flex items-center gap-3 pl-7">
                <div className="flex-1">
                  <Slider defaultValue={[4]} min={1} max={5} step={0.5} />
                </div>
                <span className="whitespace-nowrap text-sm font-semibold">
                  4.0 <Star className="inline h-3.5 w-3.5 fill-current" />
                </span>
              </div>
            </div>

            {/* Negative */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Star className="h-5 w-5 text-red-500" />
                Negative (below)
              </div>

              <div className="flex items-center gap-3 pl-7">
                <div className="flex-1">
                  <Slider defaultValue={[2.5]} min={1} max={5} step={0.5} />
                </div>
                <span className="whitespace-nowrap text-sm font-semibold">
                  2.5 <Star className="inline h-3.5 w-3.5 fill-current" />
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Right Settings */}
        <div className="space-y-3">
          {/* Auto Analyze */}
          <Card className="flex items-center justify-between gap-3 p-4 shadow-none">
            <div className="flex items-center gap-3">
              <Layers className="h-6 w-6 text-violet-600" />
              <div>
                <h3 className="text-sm font-semibold">
                  Auto-analyze new reviews
                </h3>
                <p className="text-xs text-gray-600">
                  Automatically analyze and tag new reviews using AI.
                </p>
              </div>
            </div>

            <Switch defaultChecked />
          </Card>

          {/* Notifications */}
          <Card className="space-y-4 p-4 shadow-none">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-violet-600" />
              <div>
                <h3 className="font-semibold">Notifications</h3>
                <p className="text-xs text-gray-600">
                  Choose what updates you want to receive.
                </p>
              </div>
            </div>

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

              <div className="border-t" />

              <label className="flex cursor-pointer items-start gap-3">
                <Checkbox />
                <div>
                  <p className="text-sm font-semibold">Product updates</p>
                  <p className="text-xs text-gray-600">
                    Be the first to know about new features and improvements.
                  </p>
                </div>
              </label>
            </div>
          </Card>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap justify-end gap-3 rounded-xl bg-violet-50/70 p-3">
        <Button variant="outline" className="min-w-28 bg-white">
          Discard
        </Button>

        <Button className="min-w-36 bg-violet-600 hover:bg-violet-700">
          <Check className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
