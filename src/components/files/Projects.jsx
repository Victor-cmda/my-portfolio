import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../constants";
import { Code } from "../../lib/highlight";
import { EditorFile, Heading } from "./EditorFile";

const className = (title) => title.replace(/[^A-Za-z]/g, "");

const snippet = (p) => `
[Project("${p.category}")]
public sealed class ${className(p.title)}
{
    public string[] Stack => [${p.technologies.map((t) => `"${t}"`).join(", ")}];
}`;

export function Projects() {
  return (
    <EditorFile
      id="projects"
      title={
        <Heading id="projects-title" level={2} marker="//">
          Selected work
        </Heading>
      }
    >
      <p className="prose">Production systems and products I helped design, build and keep running.</p>
      <div className="project-list">
        {PROJECTS.map((p) => (
          <article key={p.title} className="project">
            <header className="project-head">
              <span className="project-file">{className(p.title)}.cs</span>
              {p.brand ? (
                <a
                  className={`brand-chip ${p.brand.dark ? "brand-chip-dark" : ""}`}
                  href={p.brand.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.brand.name} website`}
                >
                  <img src={p.brand.logo} alt="" width="72" height="22" loading="lazy" style={{ objectFit: p.brand.fit || "contain" }} />
                  <ArrowUpRight size={12} />
                </a>
              ) : (
                <span className="project-context">{p.brandContext}</span>
              )}
            </header>
            <div className="project-body">
              <p className="project-category">{p.category}</p>
              <h3>{p.title}</h3>
              <p className="project-headline">{p.headline.replace("\n", " ")}</p>
              <p>{p.description}</p>
              <details className="project-more">
                <summary>Show details</summary>
                <p>{p.detail}</p>
              </details>
            </div>
            <Code lang="cs" className="project-code">{snippet(p)}</Code>
          </article>
        ))}
      </div>
    </EditorFile>
  );
}
