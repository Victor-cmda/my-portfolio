import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "../../constants";
import { useMotionPreferences } from "../../hooks/useMotionPreferences";
import { EditorFile, Heading } from "./EditorFile";

const COMMAND = "dotnet run --project Victor.Portfolio";
const OUTPUT = [
  ["dim", "  Determining projects to restore..."],
  ["dim", "  Victor.Portfolio -> 5+ years, 8 companies"],
  ["ok", "Build succeeded."],
  ["dim", "    0 Warning(s)"],
  ["dim", "    0 Error(s)"],
  ["info", "info: Now listening on: Foz do Iguaçu, Brazil"],
  ["info", "info: Role: Systems Analyst @ IntellTech"],
  ["info", "info: Application started. Press Ctrl+K to explore."],
];

function useTyping(reduced) {
  const [typed, setTyped] = useState(reduced ? COMMAND.length : 0);
  const [shown, setShown] = useState(reduced ? OUTPUT.length : 0);
  useEffect(() => {
    if (reduced) {
      setTyped(COMMAND.length);
      setShown(OUTPUT.length);
      return;
    }
    let t = 0;
    let s = 0;
    setTyped(0);
    setShown(0);
    const id = setInterval(() => {
      if (t < COMMAND.length) setTyped(++t);
      else if (s < OUTPUT.length) setShown(++s);
      else clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, [reduced]);
  return { typed, shown };
}

export function Readme({ onOpen }) {
  const reduced = useMotionPreferences();
  const { typed, shown } = useTyping(reduced);
  return (
    <EditorFile id="readme" className="readme" title={null}>
      <p className="md-comment" aria-hidden="true">
        &lt;!-- Backend .NET · C# · Distributed systems --&gt;
      </p>
      <p className="hero-kicker" id="readme-title">
        <span className="md-marker" aria-hidden="true"># </span>Victor Somavilla
      </p>
      <h1 className="hero-title">
        Backend .NET developer.
        <br />
        <span className="accent">Measured in milliseconds.</span>
        <span className="caret" aria-hidden="true" />
      </h1>
      <p className="hero-lede">
        C# / .NET, distributed systems with Akka.NET, SQL Server and Cassandra. Five years turning slow paths into
        fast, reliable ones — currently as a Systems Analyst at IntellTech.
      </p>
      <div className="badges" aria-label="Highlights">
        <span className="badge"><b>lang</b><i>C# / .NET</i></span>
        <span className="badge"><b>focus</b><i>distributed systems</i></span>
        <span className="badge"><b>perf</b><i className="good">46 min → 26 s</i></span>
        <span className="badge"><b>status</b><i className="good">open to work</i></span>
      </div>
      <div className="hero-actions">
        <button className="btn btn-primary" onClick={() => onOpen("projects")}>
          <span aria-hidden="true">▶</span> Explore projects
        </button>
        <a className="btn" href={`mailto:${CONTACT.email}`}>
          ./contact.sh
        </a>
        <a className="btn btn-ghost" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
          cat resume <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="window" aria-label="Terminal output of the portfolio starting up" role="img">
        <div className="window-bar" aria-hidden="true">
          <span className="window-dots"><i /><i /><i /></span>
          <span>bash — victor.portfolio</span>
        </div>
        <pre className="window-body" aria-hidden="true">
          <span className="term-prompt">~/victor-somavilla $</span> {COMMAND.slice(0, typed)}
          {typed < COMMAND.length && <span className="block-caret" />}
          {"\n"}
          {OUTPUT.slice(0, shown).map(([kind, text], i) => (
            <span key={i} className={`out-${kind}`}>
              {text}
              {"\n"}
            </span>
          ))}
          {shown === OUTPUT.length && <span className="block-caret" />}
        </pre>
      </div>

      <Heading level={2}>Quick start</Heading>
      <ul className="md-list">
        <li>
          <button className="link-button" onClick={() => onOpen("benchmark")}>benchmarks/DashboardLoad.bench.cs</button>
          {" "}— the 46-minute dashboard that now loads in 26 seconds
        </li>
        <li>
          <button className="link-button" onClick={() => onOpen("projects")}>src/Projects.cs</button>
          {" "}— distributed data platform, LarDigital, PDV, automation
        </li>
        <li>
          <button className="link-button" onClick={() => onOpen("experience")}>career.log</button>
          {" "}— eight companies, from support desk to systems analysis
        </li>
      </ul>
    </EditorFile>
  );
}
