import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT } from "../../constants";
import { FileIcon } from "./FileIcon";

const score = (text, query) => {
  // subsequence match: "pcs" finds "Projects.cs"
  const t = text.toLowerCase();
  let i = 0;
  for (const ch of query.toLowerCase().replace(/\s/g, "")) {
    i = t.indexOf(ch, i);
    if (i === -1) return false;
    i++;
  }
  return true;
};

export function CommandPalette({ open, onClose, files, actions }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const returnFocus = useRef(null);

  const items = useMemo(() => {
    const all = [
      ...files.map((f) => ({
        key: f.id,
        lang: f.lang,
        title: f.name,
        hint: f.label,
        run: () => actions.open(f.id),
      })),
      { key: "theme", title: "> Toggle color theme", hint: "Preferences", run: () => actions.toggleTheme() },
      { key: "term", title: "> Toggle terminal", hint: "Ctrl+`", run: actions.toggleTerminal },
      { key: "mail", title: "> Send an email", hint: CONTACT.email, run: () => (location.href = `mailto:${CONTACT.email}`) },
      { key: "gh", title: "> Open GitHub", hint: "github.com/Victor-cmda", run: () => window.open(CONTACT.github, "_blank", "noopener") },
      { key: "in", title: "> Open LinkedIn", hint: "linkedin.com", run: () => window.open(CONTACT.linkedin, "_blank", "noopener") },
    ];
    return query ? all.filter((it) => score(`${it.title} ${it.hint}`, query)) : all;
  }, [query, files, actions]);

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement;
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      returnFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const run = (item) => {
    if (!item) return;
    onClose();
    // let focus return before navigating so scrollIntoView focus wins
    requestAnimationFrame(item.run);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(items.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") run(items[index]);
    else if (e.key === "Tab") e.preventDefault();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Go to file or run a command"
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <input
              ref={inputRef}
              className="palette-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Type a file name or a command…"
              aria-label="Search files and commands"
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={items[index] ? `palette-${items[index].key}` : undefined}
            />
            <ul id="palette-list" className="palette-list" role="listbox">
              {items.map((it, i) => (
                <li
                  key={it.key}
                  id={`palette-${it.key}`}
                  role="option"
                  aria-selected={i === index}
                  className={i === index ? "is-selected" : ""}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => run(it)}
                >
                  {it.lang ? <FileIcon lang={it.lang} /> : <span className="file-icon" aria-hidden="true">›</span>}
                  <span className="palette-title">{it.title}</span>
                  <span className="palette-hint">{it.hint}</span>
                </li>
              ))}
              {!items.length && <li className="palette-empty">No matching files or commands</li>}
            </ul>
            <p className="palette-footer">
              <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span><kbd>↵</kbd> open</span>
              <span><kbd>esc</kbd> close</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
