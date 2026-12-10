import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Table,
} from "../ui/table";
import { TrendingDown, TrendingUp } from "lucide-react";

export default function KeywordTrendTable() {
  return (
    <div className="overflow-x-auto mt-4">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-100 hover:bg-slate-100">
            <TableHead className="font-semibold text-slate-800">
              Keyword
            </TableHead>
            <TableHead className="font-semibold text-slate-800">
              This Period
            </TableHead>
            <TableHead className="font-semibold text-slate-800">
              Last Period
            </TableHead>
            <TableHead className="font-semibold text-slate-800">
              Change
            </TableHead>
            <TableHead className="font-semibold text-slate-800">
              Trend (Last 90 days)
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {/* Service */}
          <TableRow>
            <TableCell className="font-semibold text-slate-900">
              service
            </TableCell>
            <TableCell>184</TableCell>
            <TableCell>147</TableCell>
            <TableCell>
              <span className="flex items-center gap-1 font-semibold text-green-600">
                <TrendingUp size={15} /> +25%
              </span>
            </TableCell>
            <TableCell>
              <svg
                viewBox="0 0 140 24"
                className="h-6 w-28"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 15 L20 10 L40 13 L60 7 L80 11 L100 5 L120 9 L140 3 L140 24 L0 24 Z"
                  fill="#22c55e"
                  opacity="0.10"
                />
                <path
                  d="M0 15 L20 10 L40 13 L60 7 L80 11 L100 5 L120 9 L140 3"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="2"
                />
              </svg>
            </TableCell>
          </TableRow>

          {/* Wait Time */}
          <TableRow>
            <TableCell className="font-semibold text-slate-900">
              wait time
            </TableCell>
            <TableCell>129</TableCell>
            <TableCell>168</TableCell>
            <TableCell>
              <span className="flex items-center gap-1 font-semibold text-red-500">
                <TrendingDown size={15} /> -23%
              </span>
            </TableCell>
            <TableCell>
              <svg
                viewBox="0 0 140 24"
                className="h-6 w-28"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 5 L20 8 L40 6 L60 12 L80 10 L100 15 L120 14 L140 19 L140 24 L0 24 Z"
                  fill="#ef4444"
                  opacity="0.10"
                />
                <path
                  d="M0 5 L20 8 L40 6 L60 12 L80 10 L100 15 L120 14 L140 19"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2"
                />
              </svg>
            </TableCell>
          </TableRow>
          {/* Coffee */}
          <TableRow>
            <TableCell className="font-semibold text-slate-900">
              coffee
            </TableCell>
            <TableCell>118</TableCell>
            <TableCell>97</TableCell>
            <TableCell>
              <span className="flex items-center gap-1 font-semibold text-green-600">
                <TrendingUp size={15} /> +22%
              </span>
            </TableCell>
            <TableCell>
              <svg
                viewBox="0 0 140 24"
                className="h-6 w-28"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 15 L20 12 L40 8 L60 13 L80 6 L100 9 L120 4 L140 7 L140 24 L0 24 Z"
                  fill="#22c55e"
                  opacity="0.10"
                />
                <path
                  d="M0 15 L20 12 L40 8 L60 13 L80 6 L100 9 L120 4 L140 7"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="2"
                />
              </svg>
            </TableCell>
          </TableRow>

          {/* Price */}
          <TableRow>
            <TableCell className="font-semibold text-slate-900">
              price
            </TableCell>
            <TableCell>96</TableCell>
            <TableCell>105</TableCell>
            <TableCell>
              <span className="flex items-center gap-1 font-semibold text-red-500">
                <TrendingDown size={15} /> -9%
              </span>
            </TableCell>
            <TableCell>
              <svg
                viewBox="0 0 140 24"
                className="h-6 w-28"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 6 L20 10 L40 8 L60 14 L80 11 L100 16 L120 15 L140 19 L140 24 L0 24 Z"
                  fill="#ef4444"
                  opacity="0.10"
                />
                <path
                  d="M0 6 L20 10 L40 8 L60 14 L80 11 L100 16 L120 15 L140 19"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2"
                />
              </svg>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
