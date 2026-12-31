"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { toCsv } from "@/app/lib/csv";
import { generateLeads } from "@/app/lib/leadGenerator";
import { Channel, Lead, QueueItem } from "@/app/types";
import FilterBar, { Filter, FILTERS } from "./FilterBar";
import LeadsTable from "./LeadsTable";
import SearchBox from "./SearchBox";

interface LeadEngineProps {
  leads: Lead[];
  setLeads: (leads: Lead[]) => void;
  queue: QueueItem[];
  onAddToQueue: (lead: Lead, channel: Channel) => void;
}

function download(csv: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "leadpulse-leads.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function LeadEngine({ leads, setLeads, queue, onAddToQueue }: LeadEngineProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = leads.filter(FILTERS[filter].matches).sort((a, b) => b.score - a.score);
  const { niche, city, state } = leads[0];

  return (
    <>
      <h1 className="text-3xl font-semibold text-balance sm:text-4xl">Find businesses worth fixing.</h1>
      <p className="mt-2 mb-8 max-w-2xl text-neutral-400">
        Pick a type of business and a city. LeadPulse spots what&apos;s missing online, scores each one, and drafts the
        first message.
      </p>
      <SearchBox
        niche={niche}
        location={`${city}, ${state}`}
        onSearch={(...search) => setLeads(generateLeads(...search))}
      />

      <div className="mt-8 mb-4 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">
          {niche} in {city}, {state}
        </h2>
        <button className="button-quiet" onClick={() => download(toCsv(shown, queue))} disabled={shown.length === 0}>
          <Download size={16} aria-hidden /> Export CSV
        </button>
      </div>
      <FilterBar leads={leads} filter={filter} setFilter={setFilter} />
      <LeadsTable leads={shown} queue={queue} onAddToQueue={onAddToQueue} />
    </>
  );
}
