// The editor page's own header, as a nested layout: app/editor/page.jsx stays
// the setup guide's one-line page, and the editor fills the box below.
export default function EditorLayout({ children }) {
  return (
    <>
      <header className="header">
        <div className="title">
          <span className="project-dot" aria-hidden="true" />
          <div>
            <div className="eyebrow">Spring campaign</div>
            <h1>New design</h1>
          </div>
        </div>
        <div className="header-actions">
          <div className="people" aria-label="2 people on this design">
            <span className="person" style={{ background: "#6366f1" }}>MK</span>
            <span className="person" style={{ background: "#14b8a6" }}>JS</span>
          </div>
          <a href="#" className="button">
            Share
          </a>
          <a href="#" className="button primary">
            Publish
          </a>
        </div>
      </header>
      <main className="editor">{children}</main>
    </>
  );
}
