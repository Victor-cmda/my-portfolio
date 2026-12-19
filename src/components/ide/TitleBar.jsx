import { Command, Menu, X } from "lucide-react";

export function TitleBar({ actions, explorerOpen }) {
  return (
    <header className="titlebar">
      <div className="titlebar-left">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <button
          className="icon-button explorer-toggle"
          onClick={actions.toggleExplorer}
          aria-label={explorerOpen ? "Close explorer" : "Open explorer"}
          aria-expanded={explorerOpen}
        >
          {explorerOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <a href="#readme" className="wordmark" onClick={(e) => (e.preventDefault(), actions.open("readme"))}>
          vs<span>.</span>
        </a>
      </div>
      <button className="search-trigger" onClick={actions.openPalette}>
        <span className="search-trigger-text">victor-somavilla — go to file…</span>
        <span className="search-trigger-short">Go to file…</span>
        <kbd>
          <Command size={11} />K
        </kbd>
      </button>
      <div className="titlebar-right">
        <a className="run-button" href="#projects" onClick={(e) => (e.preventDefault(), actions.open("projects"))}>
          <span aria-hidden="true">▶</span> Run
        </a>
      </div>
    </header>
  );
}
