// The app's narrow rail: placeholder links, as icons with their name on hover.
const PATHS = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  designs: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  templates: "M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 9h16M9 20V9",
  brand: "M12 21a9 9 0 1 1 9-9c0 1.7-1.3 3-3 3h-1.5a1.5 1.5 0 0 0-1 2.6A1.5 1.5 0 0 1 14.5 21zM7.5 11h.01M10.5 7.5h.01M15 7.5h.01",
  uploads: "M12 15V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
};

const LINKS = [
  ["home", "Home"],
  ["designs", "Designs", true],
  ["templates", "Templates"],
  ["brand", "Brand kit"],
  ["uploads", "Uploads"],
];

function Icon({ name }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

export default function Rail() {
  return (
    <nav className="rail" aria-label="Main">
      <a href="#" className="rail-logo" aria-label="Your app" />
      {LINKS.map(([icon, label, current]) => (
        <a key={icon} href="#" className="rail-link" aria-label={label} title={label} aria-current={current ? "page" : undefined}>
          <Icon name={icon} />
        </a>
      ))}
      <div className="rail-foot">
        <a href="#" className="rail-link" aria-label="Settings" title="Settings">
          <Icon name="settings" />
        </a>
        <span className="avatar" title="Demo User">
          DU
        </span>
      </div>
    </nav>
  );
}
