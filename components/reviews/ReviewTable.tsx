"use client";

import { Star, MessageSquare } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function ReviewsTable() {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <Table>
        {/* Table Header */}
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead className="w-10 px-3">
              <Checkbox />
            </TableHead>
            <TableHead>Author</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Review Snippet</TableHead>
            <TableHead>Sentiment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead> </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {/* Row 1 */}
          <TableRow className="bg-violet-50/50">
            <TableCell className="px-3">
              <Checkbox defaultChecked />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  N
                </div>
                <span className="text-sm font-medium">Neha Sharma</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-xl font-bold text-blue-500">G</span>
            </TableCell>
            <TableCell>
              <div className="flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-[220px] truncate text-sm">
                Amazing coffee and such a cozy atmosphere. The staff is...
              </p>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                ☻ Positive
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                Analyzed
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap text-xs">
              Nov 27, 2026
            </TableCell>
            <TableCell>
              <ReplyButton />
            </TableCell>
          </TableRow>

          {/* Row 2 */}
          <TableRow className="bg-violet-50/50">
            <TableCell className="px-3">
              <Checkbox defaultChecked />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  A
                </div>
                <span className="text-sm font-medium">Amit Verma</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-xl font-bold text-red-500">✣</span>
            </TableCell>
            <TableCell>
              <div className="flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-[220px] truncate text-sm">
                The food was really good, but the wait time was a bit long...
              </p>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                ☻ Neutral
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                Pending
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap text-xs">
              Nov 26, 2026
            </TableCell>
            <TableCell>
              <ReplyButton />
            </TableCell>
          </TableRow>

          {/* Row 3 */}
          <TableRow>
            <TableCell className="px-3">
              <Checkbox />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  P
                </div>
                <span className="text-sm font-medium">Priya Mehta</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-xl font-bold text-blue-500">G</span>
            </TableCell>
            <TableCell>
              <div className="flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-[220px] truncate text-sm">
                Loved the new pasta! Fresh, flavorful, and nicely presented...
              </p>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                ☻ Positive
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                Analyzed
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap text-xs">
              Nov 25, 2026
            </TableCell>
            <TableCell>
              <ReplyButton />
            </TableCell>
          </TableRow>

          {/* Row 4 */}
          <TableRow>
            <TableCell className="px-3">
              <Checkbox />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  R
                </div>
                <span className="text-sm font-medium">Rohit Singh</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-xl font-bold text-blue-500">G</span>
            </TableCell>
            <TableCell>
              <div className="flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-[220px] truncate text-sm">
                The coffee was okay, but it felt a bit overpriced for the
                portion...
              </p>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                ☻ Neutral
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                Analyzed
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap text-xs">
              Nov 24, 2026
            </TableCell>
            <TableCell>
              <ReplyButton />
            </TableCell>
          </TableRow>

          {/* Row 5 */}
          <TableRow className="bg-violet-50/50">
            <TableCell className="px-3">
              <Checkbox defaultChecked />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  S
                </div>
                <span className="text-sm font-medium">Sneha Kapoor</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-xl font-bold text-red-500">✣</span>
            </TableCell>
            <TableCell>
              <div className="flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-[220px] truncate text-sm">
                Not a great experience. The place was too crowded and...
              </p>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
                ☻ Negative
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
                Failed
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap text-xs">
              Nov 22, 2026
            </TableCell>
            <TableCell>
              <ReplyButton />
            </TableCell>
          </TableRow>

          {/* Row 6 */}
          <TableRow>
            <TableCell className="px-3">
              <Checkbox />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  K
                </div>
                <span className="text-sm font-medium">Karan Malhotra</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-xl font-bold text-blue-500">G</span>
            </TableCell>
            <TableCell>
              <div className="flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-[220px] truncate text-sm">
                Great ambience and friendly staff. Only issue was the parking...
              </p>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                ☻ Positive
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                Pending
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap text-xs">
              Nov 20, 2026
            </TableCell>
            <TableCell>
              <ReplyButton />
            </TableCell>
          </TableRow>

          {/* Row 7 */}
          <TableRow>
            <TableCell className="px-3">
              <Checkbox />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  M
                </div>
                <span className="text-sm font-medium">Meera Iyer</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-xl font-bold text-red-500">✣</span>
            </TableCell>
            <TableCell>
              <div className="flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-[220px] truncate text-sm">
                One of my favorite cafés in the city! Consistently great food...
              </p>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                ☻ Positive
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                Analyzed
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap text-xs">
              Nov 18, 2026
            </TableCell>
            <TableCell>
              <ReplyButton />
            </TableCell>
          </TableRow>

          {/* Row 8 */}
          <TableRow>
            <TableCell className="px-3">
              <Checkbox />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  V
                </div>
                <span className="text-sm font-medium">Vikram Joshi</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-xl font-bold text-blue-500">G</span>
            </TableCell>
            <TableCell>
              <div className="flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
                <Star className="h-4 w-4 fill-slate-200 text-slate-200" />
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-[220px] truncate text-sm">
                Good food and service, but the seating area can get noisy...
              </p>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                ☻ Neutral
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                Pending
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap text-xs">
              Nov 17, 2026
            </TableCell>
            <TableCell>
              <ReplyButton />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

function ReplyButton() {
  return (
    <button
      type="button"
      className="flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-600"
    >
      <MessageSquare className="h-3.5 w-3.5" />
      Reply
    </button>
  );
}
