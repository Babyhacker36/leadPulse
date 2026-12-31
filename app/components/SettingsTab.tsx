import { OutreachSettings } from "@/app/types";

interface SettingsTabProps {
  settings: OutreachSettings;
  setSettings: (settings: OutreachSettings) => void;
}

export default function SettingsTab({ settings, setSettings }: SettingsTabProps) {
  const { dailyLimits, secondsBetween } = settings;
  return (
    <>
      <h1 className="text-3xl font-semibold sm:text-4xl">Settings</h1>
      <p className="mt-2 mb-8 text-neutral-400">Changes apply right away.</p>
      <div className="max-w-sm space-y-6">
        <NumberField
          label="Emails per day"
          value={dailyLimits.Email}
          onChange={(Email) => setSettings({ ...settings, dailyLimits: { ...dailyLimits, Email } })}
        />
        <NumberField
          label="DMs per day"
          value={dailyLimits.DM}
          onChange={(DM) => setSettings({ ...settings, dailyLimits: { ...dailyLimits, DM } })}
        />
        <NumberField
          label="Seconds between messages"
          value={secondsBetween}
          onChange={(value) => setSettings({ ...settings, secondsBetween: value })}
        />
      </div>
    </>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type="number"
        min={1}
        max={500}
        value={value}
        onChange={(event) => onChange(Math.min(500, Math.max(1, Math.round(Number(event.target.value)))))}
        className="field"
      />
    </label>
  );
}
