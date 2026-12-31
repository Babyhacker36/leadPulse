"use client";

import { useState } from "react";
import LeadEngine from "./components/LeadEngine";
import Navbar, { Tab } from "./components/Navbar";
import OutreachTab from "./components/OutreachTab";
import SettingsTab from "./components/SettingsTab";
import { useOutreachEngine } from "./hooks/useOutreachEngine";
import { generateLeads } from "./lib/leadGenerator";
import { OutreachSettings } from "./types";

export default function LeadPulseDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("leads");
  const [leads, setLeads] = useState(() => generateLeads("Dentists", "Austin", "TX"));
  const [settings, setSettings] = useState<OutreachSettings>({
    dailyLimits: { Email: 50, DM: 30 },
    secondsBetween: 3,
  });
  const engine = useOutreachEngine(settings);

  return (
    <>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        waiting={engine.queue.filter((item) => item.status === "Queued").length}
      />
      <p className="bg-orange-500/10 px-6 py-2 text-center text-sm text-orange-200">
        This is a demo. The businesses are made up and no messages are sent.
      </p>
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        {activeTab === "leads" && (
          <LeadEngine leads={leads} setLeads={setLeads} queue={engine.queue} onAddToQueue={engine.add} />
        )}
        {activeTab === "outreach" && <OutreachTab engine={engine} settings={settings} />}
        {activeTab === "settings" && <SettingsTab settings={settings} setSettings={setSettings} />}
      </main>
    </>
  );
}
