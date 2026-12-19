import { ArrowUpRight } from "lucide-react";
import { CONTACT, EXPERIENCES } from "../../constants";
import { shortHash } from "../../lib/hash";
import { EditorFile, Heading } from "./EditorFile";

export function Career() {
  return (
    <EditorFile
      id="experience"
      title={
        <Heading id="experience-title" level={2} marker="$ git log --graph">
          <span className="sr-only">Experience</span>
        </Heading>
      }
    >
      <p className="prose">Always building. Always moving forward — backend engineering, with experience across the stack.</p>
      <ol className="git-log">
        {EXPERIENCES.map((e, i) => (
          <li key={e.year + e.company} className={`commit ${e.current ? "is-head" : ""}`}>
            <details open={i === 0}>
              <summary>
                <span className="commit-dot" aria-hidden="true" />
                <span className="commit-hash">{shortHash(e.year + e.company)}</span>
                {e.current && <span className="commit-ref">HEAD → main</span>}
                <span className="commit-msg">
                  <strong>{e.role}</strong> <span className="muted">@</span> {e.company}
                </span>
                <span className="commit-date">{e.year}</span>
              </summary>
              <div className="commit-body">
                <span className={`brand-chip ${e.brand.dark ? "brand-chip-dark" : ""}`}>
                  <img src={e.brand.logo} alt={e.brand.name} width="72" height="22" loading="lazy" style={{ objectFit: e.brand.fit || "contain" }} />
                </span>
                {e.positions && (
                  <ul className="positions">
                    {e.positions.map((p) => (
                      <li key={p.period}>
                        <span className="tk-n">*</span> {p.role} <span className="muted">· {p.period}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <p>{e.description}</p>
                {e.highlights && (
                  <ul className="diff">
                    {e.highlights.map((h) => (
                      <li key={h}>
                        <span aria-hidden="true">+ </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="tags">
                  {e.technologies.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </p>
                <a className="text-link" href={e.brand.url} target="_blank" rel="noreferrer">
                  Company website <ArrowUpRight size={12} />
                </a>
              </div>
            </details>
          </li>
        ))}
        <li className="commit commit-root">
          <span className="commit-dot" aria-hidden="true" />
          <span className="muted">(root) Initial commit — curiosity</span>
        </li>
      </ol>
      <a className="text-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
        The full story on LinkedIn <ArrowUpRight size={14} />
      </a>
    </EditorFile>
  );
}
