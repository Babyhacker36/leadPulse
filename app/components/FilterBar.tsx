import { Lead } from "@/app/types";

export const FILTERS = {
  all: { label: "All", matches: () => true },
  hot: { label: "Hot", matches: (lead: Lead) => lead.tier === "HOT" },
  website: { label: "Website problem", matches: (lead: Lead) => lead.websiteStatus !== "Good" },
  ai: { label: "No AI assistant", matches: (lead: Lead) => !lead.hasAiAgent },
  social: { label: "Social media problem", matches: (lead: Lead) => lead.socialStatus !== "Active" },
};

export type Filter = keyof typeof FILTERS;

interface FilterBarProps {
  leads: Lead[];
  filter: Filter;
  setFilter: (filter: Filter) => void;
}

export default function FilterBar({ leads, filter, setFilter }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(FILTERS) as Filter[]).map((key) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          aria-pressed={filter === key}
          className={`rounded-md border px-3 py-1.5 text-sm ${
            filter === key
              ? "border-orange-500 bg-orange-500/15 text-white"
              : "border-neutral-700 text-neutral-300 hover:border-neutral-500"
          }`}
        >
          {FILTERS[key].label} {leads.filter(FILTERS[key].matches).length}
        </button>
      ))}
    </div>
  );
}
