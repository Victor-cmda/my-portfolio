import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { FILES } from "./constants";
import { MotionPreferences } from "./hooks/useMotionPreferences";
import { useActiveSection } from "./hooks/useActiveSection";
import { TitleBar } from "./components/ide/TitleBar";
import { ActivityBar } from "./components/ide/ActivityBar";
import { Explorer } from "./components/ide/Explorer";
import { Tabs } from "./components/ide/Tabs";
import { StatusBar } from "./components/ide/StatusBar";
import { CommandPalette } from "./components/ide/CommandPalette";
import { TerminalPanel } from "./components/ide/TerminalPanel";
import { Readme } from "./components/files/Readme";
import { Benchmark } from "./components/files/Benchmark";
import { Projects } from "./components/files/Projects";
import { Stack } from "./components/files/Stack";
import { About } from "./components/files/About";
import { Career } from "./components/files/Career";
import { Contact } from "./components/files/Contact";

const storedTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

export default function App() {
  const systemReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const reduced = Boolean(systemReduced || paused);

  const [theme, setTheme] = useState(
    () => storedTheme() || "dark",
  );
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(
    () => !window.matchMedia?.("(max-width: 899px)").matches,
  );
  const editorRef = useRef(null);
  const { active, line } = useActiveSection(editorRef, FILES);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "light" ? "#f6f6f4" : "#0e1013",
    );
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* private mode */
    }
  }, [theme]);

  const open = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
      setExplorerOpen(false);
      el.focus({ preventScroll: true });
    },
    [reduced],
  );

  const toggleTheme = useCallback(
    (next) => setTheme((t) => (next === "dark" || next === "light" ? next : t === "dark" ? "light" : "dark")),
    [],
  );

  useEffect(() => {
    const onKey = (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && (e.key === "k" || e.key === "p")) {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setTerminalOpen((o) => !o);
      } else if (mod && e.key === "b") {
        e.preventDefault();
        setExplorerOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const actions = {
    open,
    theme,
    toggleTheme,
    openPalette: () => setPaletteOpen(true),
    toggleTerminal: () => setTerminalOpen((o) => !o),
    toggleExplorer: () => setExplorerOpen((o) => !o),
    closeTerminal: () => setTerminalOpen(false),
    paused,
    togglePaused: () => setPaused((p) => !p),
    systemReduced: Boolean(systemReduced),
  };

  return (
    <MotionPreferences.Provider value={reduced}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>
        <div className={`ide ${reduced ? "reduce-motion" : ""} ${explorerOpen ? "explorer-open" : ""}`}>
          <a href="#editor" className="skip-link">
            Skip to content
          </a>
          <TitleBar actions={actions} explorerOpen={explorerOpen} />
          <div className="ide-body">
            <ActivityBar actions={actions} terminalOpen={terminalOpen} />
            <Explorer files={FILES} active={active} onOpen={open} />
            <button
              className="scrim"
              aria-label="Close explorer"
              tabIndex={explorerOpen ? 0 : -1}
              onClick={() => setExplorerOpen(false)}
            />
            <div className="workbench">
              <Tabs files={FILES} active={active} onOpen={open} />
              <main id="editor" className="editor" ref={editorRef} tabIndex={-1}>
                <Readme onOpen={open} />
                <Benchmark />
                <Projects />
                <Stack />
                <About />
                <Career />
                <Contact />
                <footer className="editor-footer">
                  <span className="tk-c">{`// EOF · © ${new Date().getFullYear()} Victor Hugo Somavilla`}</span>
                  <button className="link-button" onClick={() => open("readme")}>
                    Back to top ↑
                  </button>
                </footer>
              </main>
              {terminalOpen && <TerminalPanel actions={actions} />}
            </div>
          </div>
          <StatusBar
            actions={actions}
            file={FILES.find((f) => f.id === active)}
            line={line}
            terminalOpen={terminalOpen}
          />
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            files={FILES}
            actions={actions}
          />
        </div>
      </MotionConfig>
    </MotionPreferences.Provider>
  );
}
