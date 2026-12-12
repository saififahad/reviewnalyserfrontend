import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { insightHistoryData } from "@/data/insights-page";
import { ArrowRight, CalendarDays } from "lucide-react";

export default function InsightHistoryTable() {
  return (
    <div>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-100 hover:bg-slate-100">
              <TableHead className="font-semibold text-slate-900">
                Period
              </TableHead>

              <TableHead className="font-semibold text-slate-900">
                Generated On
              </TableHead>

              <TableHead className="font-semibold text-slate-900">
                Reviews Analyzed
              </TableHead>

              <TableHead className="font-semibold text-slate-900">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {insightHistoryData.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="flex items-center gap-3 whitespace-nowrap">
                    <CalendarDays className="h-4 w-4 text-slate-700" />

                    <span className="font-medium text-slate-800">
                      {item.period}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="whitespace-nowrap font-medium text-slate-800">
                  {item.generatedOn}
                </TableCell>

                <TableCell className="font-medium text-slate-800">
                  {item.reviewsAnalyzed}
                </TableCell>

                <TableCell>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 font-semibold text-indigo-700 transition-colors hover:text-indigo-900"
                  >
                    View
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
