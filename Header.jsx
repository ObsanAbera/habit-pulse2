export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-logo" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <path d="M8 12.5l2.5 2.5L16 9.5" />
            </svg>
          </div>
          <span className="brand-name">HabitPulse</span>
        </div>
        <span className="badge badge-green">Daily tracker</span>
      </div>
    </header>
  );
}