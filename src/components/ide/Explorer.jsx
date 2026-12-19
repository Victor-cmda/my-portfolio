import { ChevronDown } from "lucide-react";
import { FileIcon } from "./FileIcon";

export function Explorer({ files, active, onOpen }) {
  const folders = [...new Set(files.map((f) => f.folder).filter(Boolean))];
  const root = files.filter((f) => !f.folder);
  const item = (f, nested) => (
    <li key={f.id}>
      <a
        href={`#${f.id}`}
        className={`tree-item ${nested ? "nested" : ""} ${active === f.id ? "is-active" : ""}`}
        aria-current={active === f.id ? "location" : undefined}
        onClick={(e) => {
          e.preventDefault();
          onOpen(f.id);
        }}
      >
        <FileIcon lang={f.lang} />
        <span className="tree-name">{f.name}</span>
        <span className="tree-label">{f.label}</span>
      </a>
    </li>
  );
  return (
    <aside className="explorer" aria-label="Explorer">
      <p className="explorer-title">Explorer</p>
      <p className="tree-root">
        <ChevronDown size={14} /> victor-somavilla
      </p>
      <ul className="tree">
        {folders.map((folder) => (
          <li key={folder}>
            <span className="tree-folder">
              <ChevronDown size={14} /> {folder}
            </span>
            <ul className="tree">{files.filter((f) => f.folder === folder).map((f) => item(f, true))}</ul>
          </li>
        ))}
        {root.map((f) => item(f, false))}
      </ul>
      <div className="explorer-hint">
        <p>
          <kbd>Ctrl</kbd> <kbd>K</kbd> go to file
        </p>
        <p>
          <kbd>Ctrl</kbd> <kbd>`</kbd> terminal
        </p>
      </div>
    </aside>
  );
}
