import { Files, Search, GitBranch, SquareTerminal, Github, Linkedin, Moon, Sun } from "lucide-react";
import { CONTACT } from "../../constants";

export function ActivityBar({ actions, terminalOpen }) {
  return (
    <nav className="activitybar" aria-label="Tools">
      <button className="activity is-active" aria-label="Explorer (Ctrl+B)" onClick={actions.toggleExplorer}>
        <Files size={20} />
      </button>
      <button className="activity" aria-label="Go to file (Ctrl+K)" onClick={actions.openPalette}>
        <Search size={20} />
      </button>
      <button className="activity" aria-label="Career history" onClick={() => actions.open("experience")}>
        <GitBranch size={20} />
      </button>
      <button
        className={`activity ${terminalOpen ? "is-active" : ""}`}
        aria-label="Toggle terminal (Ctrl+`)"
        aria-pressed={terminalOpen}
        onClick={actions.toggleTerminal}
      >
        <SquareTerminal size={20} />
      </button>
      <span className="activity-spacer" />
      <a className="activity" href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github size={20} />
      </a>
      <a className="activity" href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin size={20} />
      </a>
      <button
        className="activity"
        onClick={() => actions.toggleTheme()}
        aria-label={actions.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      >
        {actions.theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </nav>
  );
}
