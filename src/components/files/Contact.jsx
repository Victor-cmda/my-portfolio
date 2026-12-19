import { ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import { CONTACT } from "../../constants";
import { Code } from "../../lib/highlight";
import { EditorFile, Heading } from "./EditorFile";

const SCRIPT = `
#!/usr/bin/env bash
# A new service. A complex integration. A performance challenge.
# I'd love to hear what you have in mind.

EMAIL="mailto:${CONTACT.email}"
GITHUB="${CONTACT.github}"
LINKEDIN="${CONTACT.linkedin}"

open "$EMAIL"   # → let's make it happen`;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${CONTACT.email}`;
    }
  };
  return (
    <EditorFile
      id="contact"
      className="contact"
      title={
        <Heading id="contact-title" level={2} marker="#">
          What can we build together?
        </Heading>
      }
    >
      <Code lang="sh">{SCRIPT}</Code>
      <div className="contact-actions">
        <a className="btn btn-primary" href={`mailto:${CONTACT.email}`}>
          <span aria-hidden="true">▶</span> Run ./contact.sh
        </a>
        <button className="btn" onClick={copy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span aria-live="polite">{copied ? "Copied!" : CONTACT.email}</span>
        </button>
        <a className="btn btn-ghost" href={CONTACT.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} />
        </a>
        <a className="btn btn-ghost" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight size={14} />
        </a>
      </div>
    </EditorFile>
  );
}
