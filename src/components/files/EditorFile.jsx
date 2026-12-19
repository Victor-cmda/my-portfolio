import { useLayoutEffect, useRef, useState } from "react";

const LINE = 24;

/** One "file" in the editor: a section with a line-number gutter sized to its content. */
export function EditorFile({ id, title, children, className = "" }) {
  const ref = useRef(null);
  const [count, setCount] = useState(20);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setCount(Math.max(1, Math.ceil(el.offsetHeight / LINE)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id={id} className={`file ${className}`} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className="gutter" aria-hidden="true">
        <div className="gutter-lines">{Array.from({ length: count }, (_, i) => i + 1).join("\n")}</div>
      </div>
      <div className="file-body" ref={ref}>
        {title}
        {children}
      </div>
    </section>
  );
}

/** A markdown-style heading that shows its "#" markers like a source view. */
export function Heading({ id, level = 2, marker, children }) {
  const Tag = `h${level}`;
  return (
    <Tag id={id} className={`md-h md-h${level}`}>
      <span className="md-marker" aria-hidden="true">
        {marker ?? "#".repeat(level)}{" "}
      </span>
      {children}
    </Tag>
  );
}
