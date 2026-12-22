import { links } from "@/config";
import { nav, resumeLink } from "@/data";

export const out = { target: "_blank", rel: "noopener noreferrer" };
export const mail = `mailto:${links.ownerEmail}`;

export const Header = () => (
  <header className="head">
    <a href="#top" className="me">Shivam Mislankar</a>
    <nav aria-label="Sections">
      {nav.map((n) => <a key={n.href} href={n.href}>{n.name}</a>)}
    </nav>
  </header>
);

export const Elsewhere = () => (
  <p className="elsewhere">
    <a href="https://www.linkedin.com/in/shivam-mislankar/" {...out}>LinkedIn</a>
    <a href={links.sourceCode} {...out}>GitHub</a>
    <a href={resumeLink} {...out}>Resume (PDF)</a>
  </p>
);

type Entry = { title: string; org: string; date?: string; link?: string };
export const Entries = ({ title, list }: { title: string; list: Entry[] }) => (
  <div>
    <h3>{title}</h3>
    <ul className="entries">
      {list.map((e) => (
        <li key={e.title + e.org}>
          <span>
            {e.link ? <a href={e.link} {...out}>{e.title}</a> : e.title}
            <small>{e.org}</small>
          </span>
          {e.date && <time>{e.date}</time>}
        </li>
      ))}
    </ul>
  </div>
);
