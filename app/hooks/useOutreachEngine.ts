"use client";

import { useEffect, useState } from "react";
import { nextStep } from "@/app/lib/outreach";
import { Channel, Lead, OutreachSettings, QueueItem, QueueItemStatus } from "@/app/types";

const SENDING_MS = 1200;

const timestamp = () => new Date().toLocaleTimeString([], { hour12: false });

// Works through the queue one message at a time. Sending is simulated.
export function useOutreachEngine(settings: OutreachSettings) {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const step = nextStep(queue, settings);
  const itemId = step.type === "idle" ? null : step.item.id;

  useEffect(() => {
    if (!isRunning || step.type === "idle") return;
    const { item } = step;

    const update = (status: QueueItemStatus, line: string) => {
      setQueue((prev) => prev.map((entry) => (entry.id === item.id ? { ...entry, status } : entry)));
      setLogs((prev) => [...prev.slice(-99), `${timestamp()}  ${line}`]);
    };

    const actions = {
      send: () => update("Sending", `Sending ${item.channel} to ${item.business}`),
      finish: () => update("Sent", `Sent ${item.channel} to ${item.business}`),
      skip: () => update("Skipped", `Skipped ${item.business}: daily ${item.channel} limit reached`),
    };
    const delays = { send: settings.secondsBetween * 1000, finish: SENDING_MS, skip: 0 };

    const timer = setTimeout(actions[step.type], delays[step.type]);
    return () => clearTimeout(timer);
    // step is rebuilt on every render. Its type and item id say when it really changed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, step.type, itemId, settings.secondsBetween]);

  const add = (lead: Lead, channel: Channel) =>
    setQueue((prev) => [
      ...prev,
      { id: crypto.randomUUID(), leadId: lead.id, business: lead.business, channel, status: "Queued" },
    ]);

  return { queue, add, isRunning, start: () => setIsRunning(true), pause: () => setIsRunning(false), logs };
}
