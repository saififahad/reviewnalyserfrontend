type ChartLegendsProps = {
  items: {
    label: string;
    bgColor: string;
  }[];
};

export default function ChartLegends({ items }: ChartLegendsProps) {
  return (
    <div>
      <div className="flex gap-4 text-[11px] font-medium">
        {items.map((data) => {
          return (
            <span className="flex items-center gap-1.5" key={data.label}>
              <i className={`h-2 w-2 rounded-full ${data.bgColor}`} />
              {data.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
