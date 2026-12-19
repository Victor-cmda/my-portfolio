import { FileIcon } from "./FileIcon";

export function Tabs({ files, active, onOpen }) {
  const file = files.find((f) => f.id === active);
  return (
    <div className="tabs-wrap">
      <nav className="tabs" aria-label="Sections">
        {files.map((f) => (
          <a
            key={f.id}
            href={`#${f.id}`}
            className={`tab ${active === f.id ? "is-active" : ""}`}
            aria-current={active === f.id ? "location" : undefined}
            onClick={(e) => {
              e.preventDefault();
              onOpen(f.id);
            }}
          >
            <FileIcon lang={f.lang} />
            {f.name}
          </a>
        ))}
      </nav>
      <p className="breadcrumb" aria-hidden="true">
        victor-somavilla <span>›</span> {file.folder && <>{file.folder} <span>›</span> </>}
        <strong>{file.name}</strong>
      </p>
    </div>
  );
}
