export type Tab = "leads" | "outreach" | "settings";

const TABS: { id: Tab; label: string }[] = [
  { id: "leads", label: "Leads" },
  { id: "outreach", label: "Outreach" },
  { id: "settings", label: "Settings" },
];

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  waiting: number;
}

export default function Navbar({ activeTab, setActiveTab, waiting }: NavbarProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-neutral-800 bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <span className="text-lg font-semibold">
          Lead<span className="text-orange-500">Pulse</span>
        </span>
        <nav className="flex h-full gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-current={activeTab === tab.id ? "page" : undefined}
              className={`border-b-2 px-3 text-sm font-medium sm:px-4 ${
                activeTab === tab.id
                  ? "border-orange-500 text-white"
                  : "border-transparent text-neutral-400 hover:text-white"
              }`}
            >
              {tab.label}
              {tab.id === "outreach" && waiting > 0 && ` (${waiting})`}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
