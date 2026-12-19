import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { ABOUT, CONTACT, EXPERIENCES, FILES, STACK } from "../../constants";
import { shortHash } from "../../lib/hash";

const PROMPT = "victor@portfolio:~$";

const link = (href, text) => (
  <a href={href} target="_blank" rel="noreferrer">
    {text}
  </a>
);

const HELP = [
  ["help", "list commands"],
  ["ls", "list files"],
  ["open <file>", "jump to a file (also: cd, code)"],
  ["cat about.md", "print the about file"],
  ["whoami", "who is this"],
  ["git log", "career history"],
  ["stack", "tech stack"],
  ["contact", "email, GitHub, LinkedIn"],
  ["theme [dark|light]", "switch color theme"],
  ["clear", "clear the terminal"],
  ["exit", "close this panel"],
];

const COMMANDS = ["help", "ls", "open", "cd", "code", "cat", "whoami", "git", "stack", "contact", "theme", "clear", "exit", "date", "echo", "sudo"];

const findFile = (arg = "") => {
  const a = arg.toLowerCase().replace(/^\.\/|\/$/g, "");
  return FILES.find(
    (f) =>
      f.name.toLowerCase() === a ||
      f.id === a ||
      f.folder === a ||
      f.name.toLowerCase().startsWith(a) && a.length > 1,
  );
};

function execute(input, actions) {
  const [cmd, ...args] = input.trim().split(/\s+/);
  const arg = args.join(" ");
  switch (cmd) {
    case "":
      return [];
    case "help":
      return [
        <div key="h" className="term-grid">
          {HELP.map(([c, d]) => (
            <span key={c}>
              <b>{c}</b>
              <span>{d}</span>
            </span>
          ))}
        </div>,
      ];
    case "ls":
      return [
        <span key="ls" className="term-ls">
          {[...new Set(FILES.map((f) => f.folder).filter(Boolean))].map((d) => (
            <b key={d}>{d}/</b>
          ))}
          {FILES.filter((f) => !f.folder).map((f) => (
            <span key={f.id}>{f.name}</span>
          ))}
        </span>,
      ];
    case "open":
    case "cd":
    case "code":
    case "vim": {
      const f = findFile(arg);
      if (!f) return [{ err: `${cmd}: ${arg || "missing file"}: no such file. Try \`ls\`.` }];
      actions.open(f.id);
      return [`Opening ${f.folder ? `${f.folder}/` : ""}${f.name}…`];
    }
    case "cat": {
      if (/about/.test(arg)) return ABOUT.paragraphs;
      if (/readme/i.test(arg)) return ["# Victor Somavilla", "Backend .NET developer. Measured in milliseconds."];
      const f = findFile(arg);
      if (f) {
        actions.open(f.id);
        return [`(binary-ish) opened ${f.name} in the editor instead.`];
      }
      return [{ err: `cat: ${arg || "missing operand"}: no such file` }];
    }
    case "whoami":
      return ["Victor Hugo Somavilla — Systems Analyst, backend .NET developer.", `Based in ${CONTACT.address}.`];
    case "git":
      if (args[0] !== "log") return [{ err: `git: '${args[0] ?? ""}' is not supported here. Try \`git log\`.` }];
      return EXPERIENCES.map((e) => (
        <span key={e.year + e.company}>
          <span className="tk-n">{shortHash(e.year + e.company)}</span> {e.role} @ {e.company}{" "}
          <span className="term-dim">({e.year})</span>
        </span>
      ));
    case "stack":
      return STACK.map((g) => (
        <span key={g.label}>
          <b>{g.label}</b> <span className="term-dim">→</span> {g.items.join(", ")}
        </span>
      ));
    case "contact":
      return [
        <span key="m">email     {link(`mailto:${CONTACT.email}`, CONTACT.email)}</span>,
        <span key="g">github    {link(CONTACT.github, CONTACT.github.replace("https://", ""))}</span>,
        <span key="l">linkedin  {link(CONTACT.linkedin, CONTACT.linkedin.replace("https://www.", ""))}</span>,
      ];
    case "theme": {
      if (arg && arg !== "dark" && arg !== "light") return [{ err: "theme: use `theme dark` or `theme light`" }];
      actions.toggleTheme(arg || undefined);
      return [`Theme set to ${arg || (actions.theme === "dark" ? "light" : "dark")}.`];
    }
    case "date":
      return [new Date().toString()];
    case "echo":
      return [arg];
    case "sudo":
      if (/hire/.test(arg)) {
        actions.open("contact");
        return ["[sudo] permission granted. Opening contact.sh — let’s talk."];
      }
      return [{ err: "sudo: nice try. Maybe `sudo hire victor`?" }];
    case "exit":
      actions.closeTerminal();
      return [];
    default:
      return [{ err: `${cmd}: command not found. Type \`help\`.` }];
  }
}

export function TerminalPanel({ actions }) {
  const [lines, setLines] = useState(() => [
    { welcome: true },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const submit = (e) => {
    e.preventDefault();
    const input = value;
    setValue("");
    setCursor(-1);
    if (input.trim()) setHistory((h) => [input, ...h].slice(0, 50));
    if (input.trim() === "clear") return setLines([]);
    const out = execute(input, actions);
    setLines((l) => [...l, { cmd: input }, ...out.map((o) => (o?.err ? o : { out: o }))]);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const next = Math.min(history.length - 1, cursor + 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(next);
      setValue(next >= 0 ? history[next] : "");
    } else if (e.key === "Tab" && value.trim()) {
      const parts = value.split(" ");
      const last = parts.at(-1).toLowerCase();
      const pool = parts.length === 1 ? COMMANDS : FILES.map((f) => f.name);
      const hit = pool.find((p) => p.toLowerCase().startsWith(last));
      if (hit) {
        e.preventDefault();
        parts[parts.length - 1] = hit;
        setValue(parts.join(" ") + (parts.length === 1 ? " " : ""));
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <section className="terminal-panel" aria-label="Terminal">
      <div className="panel-tabs">
        <span className="panel-tab is-active">Terminal</span>
        <span className="panel-tab">Output</span>
        <span className="panel-tab hide-sm">Problems <i>0</i></span>
        <button className="icon-button panel-close" onClick={actions.closeTerminal} aria-label="Close terminal">
          <X size={15} />
        </button>
      </div>
      <div
        className="terminal-body"
        ref={bodyRef}
        onClick={() => window.getSelection()?.isCollapsed && inputRef.current?.focus()}
      >
        <div role="log" aria-live="polite">
          {lines.map((l, i) =>
            l.welcome ? (
              <p key={i} className="term-dim">
                Welcome! This terminal works. Try <b>help</b>, <b>ls</b>, <b>open projects</b> or <b>sudo hire victor</b>.
              </p>
            ) : l.cmd !== undefined ? (
              <p key={i}>
                <span className="term-prompt">{PROMPT}</span> {l.cmd}
              </p>
            ) : (
              <p key={i} className={l.err ? "term-err" : undefined}>
                {l.err ?? l.out}
              </p>
            ),
          )}
        </div>
        <form onSubmit={submit} className="term-input-row">
          <label htmlFor="term-input" className="term-prompt">
            {PROMPT}
          </label>
          <input
            id="term-input"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            aria-describedby="term-help"
          />
          <span id="term-help" className="sr-only">
            Type help and press Enter to list commands.
          </span>
        </form>
      </div>
    </section>
  );
}
