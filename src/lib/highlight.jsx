// A tiny, dependency-free highlighter: just enough for the snippets on this page.
const KEYWORDS = {
  cs: "public|private|internal|sealed|class|record|string|var|new|return|async|await|static|readonly|namespace|using|get|init|int|double|const|void|this|null|true|false|in|foreach|override",
  sh: "echo|open|export|if|then|fi|exit|printf|read|case|esac",
};

const RULES = {
  cs: [
    [/\/\/[^\n]*/y, "c"],
    [/"(?:[^"\\\n]|\\.)*"/y, "s"],
    [/\[[A-Z][A-Za-z]*(?=\()/y, "a"],
    [new RegExp(`\\b(?:${KEYWORDS.cs})\\b`, "y"), "k"],
    [/\b[A-Z][A-Za-z0-9_]*(?=\s*\()/y, "f"],
    [/\b[A-Z][A-Za-z0-9_]*\b/y, "t"],
    [/\b\d+(?:\.\d+)?\b/y, "n"],
  ],
  xml: [
    [/<!--[\s\S]*?-->/y, "c"],
    [/<\/?[A-Za-z][\w.]*/y, "k"],
    [/\/?>/y, "k"],
    [/\b[A-Za-z]+(?==)/y, "a"],
    [/"[^"\n]*"/y, "s"],
  ],
  sh: [
    [/#[^\n]*/y, "c"],
    [/"(?:[^"\\\n]|\\.)*"/y, "s"],
    [/\$[A-Z_]+/y, "t"],
    [new RegExp(`\\b(?:${KEYWORDS.sh})\\b`, "y"), "k"],
    [/\b[A-Z_]{2,}(?==)/y, "a"],
  ],
};

const URL_RE = /^"((?:https?:\/\/|mailto:)[^"]+)"$/;

function highlight(source, lang) {
  const rules = RULES[lang];
  if (!rules) return source;
  const out = [];
  let plain = "";
  let i = 0;
  const flush = () => {
    if (plain) out.push(plain);
    plain = "";
  };
  while (i < source.length) {
    let matched = false;
    for (const [re, cls] of rules) {
      re.lastIndex = i;
      const m = re.exec(source);
      if (m && m[0].length) {
        flush();
        const url = cls === "s" && m[0].match(URL_RE);
        out.push(
          url ? (
            <a key={i} className="tk-s tk-link" href={url[1]} target="_blank" rel="noreferrer">
              {m[0]}
            </a>
          ) : (
            <span key={i} className={`tk-${cls}`}>
              {m[0]}
            </span>
          ),
        );
        i += m[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      // keep identifiers whole so a rule cannot match mid-word
      const word = /[A-Za-z0-9_]+|./ys;
      word.lastIndex = i;
      const w = word.exec(source)[0];
      plain += w;
      i += w.length;
    }
  }
  flush();
  return out;
}

export function Code({ children, lang, className = "" }) {
  return (
    <pre className={`code ${className}`}>
      <code>{highlight(children.replace(/^\n/, ""), lang)}</code>
    </pre>
  );
}
