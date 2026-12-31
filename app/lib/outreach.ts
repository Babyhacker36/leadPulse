import { Channel, LeadStatus, OutreachSettings, QueueItem } from "@/app/types";

export type Step =
  | { type: "finish"; item: QueueItem }
  | { type: "skip"; item: QueueItem }
  | { type: "send"; item: QueueItem }
  | { type: "idle" };

export function countSent(queue: QueueItem[], channel: Channel): number {
  return queue.filter((item) => item.channel === channel && item.status === "Sent").length;
}

// Looks at the queue and decides the one thing to do next.
export function nextStep(queue: QueueItem[], settings: OutreachSettings): Step {
  const sending = queue.find((item) => item.status === "Sending");
  if (sending) return { type: "finish", item: sending };

  const queued = queue.find((item) => item.status === "Queued");
  if (!queued) return { type: "idle" };

  const atLimit = countSent(queue, queued.channel) >= settings.dailyLimits[queued.channel];
  return { type: atLimit ? "skip" : "send", item: queued };
}

export function leadStatus(queue: QueueItem[], leadId: string): LeadStatus {
  const items = queue.filter((item) => item.leadId === leadId);
  if (items.some((item) => item.status === "Sent")) return "Contacted";
  if (items.some((item) => item.status === "Queued" || item.status === "Sending")) return "Queued";
  return "New";
}

export function isInQueue(queue: QueueItem[], leadId: string, channel: Channel): boolean {
  return queue.some((item) => item.leadId === leadId && item.channel === channel && item.status !== "Skipped");
}
