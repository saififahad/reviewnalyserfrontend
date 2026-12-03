"use client";

import ReviewFilter from "./ReviewFilter";
import ReviewFiltersHeader from "./ReviewFiltersHeader";
import ActiveFilters from "./ActiveFilters";

export default function ReviewFilters() {
  return (
    <div className="w-full rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
      <ReviewFiltersHeader />
      <ReviewFilter />
      <ActiveFilters />
    </div>
  );
}
