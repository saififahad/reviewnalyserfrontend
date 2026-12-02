import ReviewFilters from "@/components/reviews/ReviewFilters";
import ReviewTable from "@/components/reviews/ReviewTable";
import ReviewTablePagination from "@/components/reviews/ReviewtablePagination";

export default function page() {
  return (
    <div className="space-y-4">
      <ReviewFilters />
      <ReviewTable />
      <ReviewTablePagination />
    </div>
  );
}
