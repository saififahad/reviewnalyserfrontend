"use client";

import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaYelp } from "react-icons/fa";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const SOURCES = ["Google", "Yelp"];

export default function SourceFilter() {
  const [selected, setSelected] = useState<string[]>(["Google", "Yelp"]);

  const toggle = (name: string) =>
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name],
    );
  return (
    <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      <label className="mb-2 block text-xs font-semibold text-gray-800">
        Source
      </label>
      <div className="flex h-9 min-w-0 items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-2">
        {selected.map((name) => (
          <span
            key={name}
            className="flex items-center gap-2 rounded-full bg-indigo-50 py-1 pl-1 pr-3 text-sm font-semibold text-slate-800"
          >
            {name === "Google" ? (
              <FcGoogle size={16} />
            ) : (
              <FaYelp color="#FF1A1A" size={16} />
            )}
            {/* {name} */}
            <button
              onClick={() => toggle(name)}
              aria-label={`Remove ${name}`}
              className="text-indigo-600 hover:text-indigo-800"
            >
              <X className="h-4 w-4" />
            </button>
          </span>
        ))}

        <DropdownMenu>
          <DropdownMenuTrigger className="ml-1 rounded p-1 text-slate-800 outline-none hover:bg-slate-100">
            <ChevronDown className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {SOURCES.map((name) => (
              <DropdownMenuCheckboxItem
                defaultChecked={true}
                key={name}
                checked={selected.includes(name)}
                onCheckedChange={() => toggle(name)}
              >
                {name}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
