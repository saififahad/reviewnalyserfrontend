import { Star } from "lucide-react";
import { Slider } from "../ui/slider";

export default function SentimentThreshold() {
  const sliderStyle = `**:data-[slot=slider-range]:bg-purple-600
                  **:data-[slot=slider-track]:bg-purple-100
                  **:data-[slot=slider-thumb]:border-purple-600
                  **:data-[slot=slider-thumb]:ring-purple-200`;
  return (
    <div>
      <div className="border-t pt-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Star className="h-5 w-5 text-green-500" />
            Positive (above)
          </div>
          <div className="flex items-center gap-3 pl-7">
            <div className="flex-1">
              <Slider
                defaultValue={[4]}
                min={1}
                max={5}
                step={0.5}
                className={sliderStyle}
              />
            </div>
            <span className="whitespace-nowrap text-sm font-semibold">
              4.0 <Star className="inline h-3.5 w-3.5 fill-current" />
            </span>
          </div>
        </div>
        <div className="mt-7 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Star className="h-5 w-5 text-red-500" />
          </div>
          <div className="flex items-center gap-3 pl-7">
            <div className="flex-1">
              <Slider
                defaultValue={[2.5]}
                min={1}
                max={5}
                step={0.5}
                className={sliderStyle}
              />
            </div>
            <span className="whitespace-nowrap text-sm font-semibold">
              2.5 <Star className="inline h-3.5 w-3.5 fill-current" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
