import { GitBranch, Pause, Play, SquareTerminal, CircleCheck } from "lucide-react";

export function StatusBar({ actions, file, line, terminalOpen }) {
  const lang = { md: "Markdown", cs: "C#", xml: "MSBuild", sh: "Shell", log: "Log" }[file.lang];
  return (
    <footer className="statusbar">
      <div className="status-group">
        <span className="status-item status-branch">
          <GitBranch size={13} /> main
        </span>
        <span className="status-item hide-sm">
          <CircleCheck size={13} /> 0 errors · 0 warnings
        </span>
        <span className="status-item status-open">
          <i aria-hidden="true" /> Open to opportunities
        </span>
      </div>
      <div className="status-group">
        <span className="status-item hide-sm">Ln {line}, Col 1</span>
        <span className="status-item hide-sm">UTF-8</span>
        <span className="status-item">{lang}</span>
        <button
          className="status-item status-button"
          onClick={actions.togglePaused}
          disabled={actions.systemReduced}
          aria-pressed={actions.paused || actions.systemReduced}
        >
          {actions.paused || actions.systemReduced ? <Play size={12} /> : <Pause size={12} />}
          <span className="hide-sm">
            {actions.systemReduced ? "Reduced motion" : actions.paused ? "Play animations" : "Pause animations"}
          </span>
        </button>
        <button className="status-item status-button" onClick={actions.toggleTerminal} aria-pressed={terminalOpen}>
          <SquareTerminal size={13} /> Terminal
        </button>
      </div>
    </footer>
  );
}
