import { ArrowUpRight } from "lucide-react";
import profile from "../../assets/PictureProfileVictor.png";
import { ABOUT, CONTACT } from "../../constants";
import { EditorFile, Heading } from "./EditorFile";

export function About() {
  return (
    <EditorFile id="about" title={null}>
      <div className="about-grid">
        <div className="about-copy">
          <Heading id="about-title" level={2}>Hello, I’m Victor.</Heading>
          <p className="about-sub">A developer’s mind. A maker’s curiosity.</p>
          {ABOUT.paragraphs.map((p) => (
            <p key={p} className="prose">{p}</p>
          ))}
          <Heading level={3}>Education</Heading>
          <p className="prose">
            <strong>{ABOUT.education.degree}</strong>
            <br />
            <span className="muted">{ABOUT.education.school} · {ABOUT.education.period}</span>
          </p>
          <a className="text-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
            More about me on LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>
        <figure className="image-preview">
          <div className="window-bar">
            <span>profile.png</span>
            <span className="muted">500 × 500</span>
          </div>
          <img src={profile} alt="Victor Hugo Somavilla" width="500" height="500" loading="lazy" />
        </figure>
      </div>
    </EditorFile>
  );
}
