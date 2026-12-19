import { STACK } from "../../constants";
import { EditorFile, Heading } from "./EditorFile";

export function Stack() {
  return (
    <EditorFile
      id="stack"
      title={
        <Heading id="stack-title" level={2} marker="<!--">
          A backend built to deliver. <span className="md-marker" aria-hidden="true">--&gt;</span>
        </Heading>
      }
    >
      <pre className="code xml">
        <code>
          <span className="tk-k">&lt;Project</span> <span className="tk-a">Sdk</span>=<span className="tk-s">&quot;Victor.Somavilla&quot;</span>
          <span className="tk-k">&gt;</span>
        </code>
      </pre>
      <div className="stack-groups">
        {STACK.map((g) => (
          <div key={g.label} className="stack-group">
            <p className="xml-line">
              <span className="tk-k">&lt;ItemGroup</span> <span className="tk-a">Label</span>=
              <span className="tk-s">&quot;{g.label}&quot;</span>
              <span className="tk-k">&gt;</span>
            </p>
            <p className="stack-note"><span className="tk-c" aria-hidden="true">&lt;!-- </span>{g.note}<span className="tk-c" aria-hidden="true"> --&gt;</span></p>
            <ul className="packages" aria-label={g.label}>
              {g.items.map((it) => (
                <li key={it}>
                  <span className="tk-k" aria-hidden="true">&lt;PackageReference</span>{" "}
                  <span className="tk-a" aria-hidden="true">Include</span>
                  <span aria-hidden="true">=</span>
                  <span className="tk-s">
                    <span aria-hidden="true">&quot;</span>
                    {it}
                    <span aria-hidden="true">&quot;</span>
                  </span>{" "}
                  <span className="tk-k" aria-hidden="true">/&gt;</span>
                </li>
              ))}
            </ul>
            <p className="xml-line"><span className="tk-k">&lt;/ItemGroup&gt;</span></p>
          </div>
        ))}
      </div>
      <p className="xml-line"><span className="tk-k">&lt;/Project&gt;</span></p>
    </EditorFile>
  );
}
