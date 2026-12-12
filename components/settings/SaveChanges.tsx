import { Button } from "../ui/button";
import { Check } from "lucide-react";

export default function SaveChanges() {
  return (
    <div>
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
