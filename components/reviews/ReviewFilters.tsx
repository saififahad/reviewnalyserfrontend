"use client";

import {
  Filter,
  Star,
  Smile,
  Tag,
  MessageCircle,
  Check,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ReviewFilters() {
  return (
    <div className="w-full rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50">
            <Filter className="h-5 w-5 text-violet-600" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
            <p className="text-sm text-slate-500">
              Narrow down reviews to find specific insights
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" className="h-9 rounded-lg">
            Clear All
          </Button>

          <Button className="h-9 rounded-lg bg-violet-600 hover:bg-violet-700">
            <Check className="mr-2 h-4 w-4" />
            Apply Filters
          </Button>
        </div>
      </div>

      {/* Dropdown Filters */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {/* Source */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-800">Source</label>

          <Select defaultValue="all">
            <SelectTrigger className="h-10 w-full rounded-xl border-slate-200">
              <span className="flex items-center gap-3">
                <span className="text-lg font-bold text-blue-500">G</span>
                <SelectValue placeholder="All Sources" />
              </span>
            </SelectTrigger>

            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="google">Google</SelectItem>
              <SelectItem value="yelp">Yelp</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Rating */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-800">Rating</label>

          <Select defaultValue="all">
            <SelectTrigger className="h-10 w-full rounded-xl border-slate-200">
              <span className="flex items-center gap-3">
                <Star className="h-5 w-5 text-orange-400" />
                <SelectValue placeholder="All Ratings" />
              </span>
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Ratings</SelectItem>
              <SelectItem value="5-stars">5 Stars</SelectItem>
              <SelectItem value="4-5-stars">4-5 Stars</SelectItem>
              <SelectItem value="3-stars">3 Stars</SelectItem>
              <SelectItem value="1-2-stars">1-2 Stars</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sentiment */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-800">
            Sentiment
          </label>

          <Select defaultValue="all">
            <SelectTrigger className="h-10 w-full rounded-xl border-slate-200">
              <span className="flex items-center gap-3">
                <Smile className="h-5 w-5 text-green-500" />
                <SelectValue placeholder="All Sentiments" />
              </span>
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Sentiments</SelectItem>
              <SelectItem value="positive">Positive</SelectItem>
              <SelectItem value="neutral">Neutral</SelectItem>
              <SelectItem value="negative">Negative</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Topic */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-800">Topic</label>

          <Select defaultValue="all">
            <SelectTrigger className="h-10 w-full rounded-xl border-slate-200">
              <span className="flex items-center gap-3">
                <Tag className="h-5 w-5 text-violet-500" />
                <SelectValue placeholder="All Topics" />
              </span>
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Topics</SelectItem>
              <SelectItem value="service">Service</SelectItem>
              <SelectItem value="food">Food</SelectItem>
              <SelectItem value="pricing">Pricing</SelectItem>
              <SelectItem value="staff">Staff</SelectItem>
              <SelectItem value="ambience">Ambience</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reply Status */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-800">
            Reply Status
          </label>

          <Select defaultValue="all">
            <SelectTrigger className="h-10 w-full rounded-xl border-slate-200">
              <span className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-slate-500" />
                <SelectValue placeholder="All Reviews" />
              </span>
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Reviews</SelectItem>
              <SelectItem value="replied">Replied</SelectItem>
              <SelectItem value="not-replied">Not Replied</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active Filters */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-lg bg-violet-50 px-3 py-2 text-sm font-medium text-slate-600">
            Active Filters:
          </span>

          {/* Google */}
          <div className="flex items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-1.5">
            <span className="text-lg font-bold text-blue-500">G</span>
            <span className="text-sm font-medium text-slate-700">Google</span>
            <X className="h-4 w-4 text-slate-400" />
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-1.5">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-slate-700">
              4-5 Stars
            </span>
            <X className="h-4 w-4 text-slate-400" />
          </div>

          {/* Sentiment */}
          <div className="flex items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-1.5">
            <Smile className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium text-slate-700">Positive</span>
            <X className="h-4 w-4 text-slate-400" />
          </div>

          {/* Topic */}
          <div className="flex items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-1.5">
            <Tag className="h-4 w-4 text-violet-500" />
            <span className="text-sm font-medium text-slate-700">Service</span>
            <X className="h-4 w-4 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
