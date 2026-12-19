const LABELS = { md: "M↓", cs: "C#", xml: "<>", sh: "$_", log: "≡" };

export function FileIcon({ lang }) {
  return (
    <span className={`file-icon file-icon-${lang}`} aria-hidden="true">
      {LABELS[lang] ?? "•"}
    </span>
  );
}
