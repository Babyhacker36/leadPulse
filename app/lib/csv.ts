import { findGaps } from "./gapDetector";
import { leadStatus } from "./outreach";
import { Lead, QueueItem } from "@/app/types";

export function toCsv(leads: Lead[], queue: QueueItem[]): string {
  const rows = leads.map((lead) => [
    lead.business, lead.phone, lead.email, lead.city, lead.state,
    findGaps(lead).map((gap) => gap.label).join("; "),
    String(lead.score), lead.tier, leadStatus(queue, lead.id),
  ]);
  const header = ["Business", "Phone", "Email", "City", "State", "Gaps", "Score", "Tier", "Status"];
  // A leading = + - or @ would run as a formula in Excel, so put a quote in front of it.
  const cell = (value: string) => `"${value.replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  return [header, ...rows].map((row) => row.map(cell).join(",")).join("\n");
}
