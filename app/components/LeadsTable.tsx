"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { draftMessage, findGaps } from "@/app/lib/gapDetector";
import { isInQueue, leadStatus } from "@/app/lib/outreach";
import { Channel, Lead, QueueItem } from "@/app/types";

interface LeadsTableProps {
  leads: Lead[];
  queue: QueueItem[];
  onAddToQueue: (lead: Lead, channel: Channel) => void;
}

const TIERS: Record<Lead["tier"], { label: string; color: string }> = {
  HOT: { label: "Hot", color: "text-orange-400" },
  WARM: { label: "Warm", color: "text-amber-200" },
  COLD: { label: "Cold", color: "text-neutral-400" },
};

export default function LeadsTable({ leads, queue, onAddToQueue }: LeadsTableProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (leads.length === 0) {
    return <p className="mt-6 text-neutral-400">No leads match this filter. Try another one.</p>;
  }

  return (
    <ul className="mt-4 divide-y divide-neutral-800 border-y border-neutral-800">
      {leads.map((lead) => {
        const isOpen = openId === lead.id;
        const gaps = findGaps(lead);
        return (
          <li key={lead.id}>
            <button
              onClick={() => setOpenId(isOpen ? null : lead.id)}
              aria-expanded={isOpen}
              className="grid w-full grid-cols-[3.5rem_1fr_auto] items-center gap-4 py-4 text-left hover:bg-neutral-900 sm:grid-cols-[3.5rem_1fr_6rem_auto] sm:px-3"
            >
              <span className={TIERS[lead.tier].color}>
                <span className="block text-2xl font-semibold tabular-nums">{lead.score}</span>
                <span className="text-sm">{TIERS[lead.tier].label}</span>
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{lead.business}</span>
                <span className="block text-sm text-neutral-400">
                  {gaps.map((gap) => gap.label).join(", ") || "Nothing to fix"}
                </span>
              </span>
              <span className="hidden text-sm text-neutral-300 sm:block">{leadStatus(queue, lead.id)}</span>
              <ChevronDown size={20} aria-hidden className={isOpen ? "rotate-180" : ""} />
            </button>

            {isOpen && (
              <div className="grid gap-6 pb-6 sm:px-3 md:grid-cols-[1fr_2fr]">
                <dl className="space-y-3 text-sm">
                  <Detail label="Phone" value={lead.phone} />
                  <Detail label="Email" value={lead.email} />
                  <Detail label="Website" value={lead.domain ?? "None found"} />
                  <Detail label="Status" value={leadStatus(queue, lead.id)} />
                </dl>
                <div>
                  <h3 className="text-sm font-medium">Draft message</h3>
                  <p className="mt-2 rounded-md bg-neutral-900 p-4 text-sm whitespace-pre-line text-neutral-200">
                    {draftMessage(lead)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {(["Email", "DM"] as const).map((channel) => {
                      const added = isInQueue(queue, lead.id, channel);
                      return (
                        <button
                          key={channel}
                          className="button-quiet"
                          disabled={added}
                          onClick={() => onAddToQueue(lead, channel)}
                        >
                          {added ? `${channel} added` : `Add ${channel} to outreach`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-neutral-400">{label}</dt>
      <dd className="break-words">{value}</dd>
    </div>
  );
}
