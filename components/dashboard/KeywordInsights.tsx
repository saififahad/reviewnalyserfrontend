export default function KeywordInsights({
  keyword = [],
}: {
  keyword: {
    id: number;
    name: string;
    count: number;
  }[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {keyword.map((word) => (
        <span
          className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-gray-700"
          key={word.id}
        >
          {word.name}
        </span>
      ))}
    </div>
  );
}
