import { Pause, Play } from "lucide-react";
import { useOutreachEngine } from "@/app/hooks/useOutreachEngine";
import { countSent } from "@/app/lib/outreach";
import { OutreachSettings, QueueItem } from "@/app/types";

interface OutreachTabProps {
  engine: ReturnType<typeof useOutreachEngine>;
  settings: OutreachSettings;
}

const STATUS_COLORS: Record<QueueItem["status"], string> = {
  Queued: "text-neutral-400",
  Sending: "text-orange-400",
  Sent: "text-emerald-400",
  Skipped: "text-red-300",
};

export default function OutreachTab({ engine, settings }: OutreachTabProps) {
  const { queue, isRunning, start, pause, logs } = engine;
  const hasWork = queue.some((item) => item.status === "Queued" || item.status === "Sending");

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">Outreach</h1>
          <p className="mt-2 text-neutral-400">
            One message at a time, {settings.secondsBetween} {settings.secondsBetween === 1 ? "second" : "seconds"} apart, up to your daily limits.
          </p>
        </div>
        <button className="button" onClick={isRunning ? pause : start} disabled={!isRunning && !hasWork}>
          {isRunning ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
          {isRunning ? "Pause" : "Start sending"}
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {(["Email", "DM"] as const).map((channel) => {
          const sent = countSent(queue, channel);
          const limit = settings.dailyLimits[channel];
          return (
            <label key={channel} className="text-sm">
              <span className="flex justify-between">
                <span className="font-medium">{channel}s sent today</span>
                <span className="tabular-nums">
                  {sent} of {limit}
                </span>
              </span>
              <progress value={sent} max={limit} className="limit-bar" />
            </label>
          );
        })}
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="mb-3 text-xl font-semibold">Queue</h2>
          {queue.length === 0 ? (
            <p className="text-neutral-400">Nothing here yet. Open a lead and add it to outreach.</p>
          ) : (
            <ul className="divide-y divide-neutral-800 border-y border-neutral-800">
              {queue.map((item) => (
                <li key={item.id} className="flex justify-between gap-4 py-3">
                  <span className="min-w-0">
                    {item.business}
                    <span className="block text-sm text-neutral-400">{item.channel}</span>
                  </span>
                  <span className={`text-sm ${STATUS_COLORS[item.status]}`}>{item.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section>
          <h2 className="mb-3 text-xl font-semibold">Activity</h2>
          <div role="log" className="h-72 overflow-y-auto rounded-md bg-neutral-900 p-4 font-mono text-sm text-neutral-300">
            {logs.length === 0 && <p className="text-neutral-400">Activity shows up here once you start.</p>}
            {logs.toReversed().map((line, index) => (
              <p key={logs.length - index}>{line}</p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
