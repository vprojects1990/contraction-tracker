type Tab = 'timer' | 'history';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TimerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2 2" />
    <path d="M5 3L2 6" />
    <path d="M22 6l-3-3" />
    <line x1="12" y1="1" x2="12" y2="3" />
  </svg>
);

const HistoryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v5h5" />
    <path d="M3 8a9 9 0 1 1 1.5 5.5" />
    <path d="M12 7v5l3 3" />
  </svg>
);

const tabs: { id: Tab; label: string; Icon: () => React.JSX.Element }[] = [
  { id: 'timer', label: 'Timer', Icon: TimerIcon },
  { id: 'history', label: 'History', Icon: HistoryIcon },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-stone-50 dark:bg-stone-800 border-t border-stone-200 dark:border-stone-700 pb-[env(safe-area-inset-bottom)]">
      <div className="flex">
        {tabs.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex-1 flex flex-col items-center py-2 transition-colors ${
                active
                  ? 'text-amber-700 dark:text-amber-500'
                  : 'text-stone-400 dark:text-stone-500'
              }`}
            >
              <Icon />
              <span className="text-xs mt-1">{label}</span>
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-amber-700 dark:bg-amber-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
