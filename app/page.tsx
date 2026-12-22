import { BoardMotion } from "@/components/board-motion";
import { Elsewhere, Entries, Header, mail, out } from "@/components/parts";
import { cards, certificates, duties, projects, results, resumeLink, scope, simulations, skills } from "@/data";

import "./base.css";
import "./board.css";

const tones = ["mint", "pink", "yellow", "lilac"];

const Page = () => (
  <>
    <Header />
    <main>
      <section id="top" className="stage">
        <div className="pin">
          <div className="hero">
            <h1>Shivam <span>Mislankar</span></h1>
            <div>
              <p className="lede">Associate PMO at Anunta Tech, Bengaluru. I get work to done, and I can read the code behind it.</p>
              <p className="actions">
                <a className="button solid" href={resumeLink} {...out}>Open resume</a>
                <a className="button" href={mail}>Email me</a>
              </p>
            </div>
          </div>
          <div className="board" data-board>
            {["Up next", "In progress", "Done"].map((name, i) => (
              <div key={name} className="lane" data-lane>
                <p>{name} <span data-count aria-hidden="true">{i === 0 ? cards.length : 0}</span></p>
                {i === 1 && <b data-when aria-hidden="true" />}
              </div>
            ))}
            {cards.map((c) => (
              <article key={c.title} className={`card ${c.tone}`} data-card data-date={c.date} data-stays={c.stays ? "" : undefined}>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
                <time>{c.date}</time>
              </article>
            ))}
            <div className="card empty" data-next>
              <h2>Your project goes here</h2>
              <a href={mail}>Email me</a>
            </div>
          </div>
        </div>
        <BoardMotion />
      </section>

      <section id="work" className="band yellow">
        <h2 className="title">In progress: Anunta Tech</h2>
        <p className="intro">Associate PMO on the Omnissa Horizon and Workspace ONE Accelerator services, since April 2026.</p>
        <div className="two results">
          {results.map((r) => (
            <div key={r.title}><p className="figure">{r.figure}</p><h3>{r.title}</h3><p>{r.body}</p></div>
          ))}
        </div>
        <dl className="four scope">
          {scope.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.figure}</dd></div>)}
        </dl>
        <ul className="checks">
          {duties.map((d) => (
            <li key={d.title}>
              <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" /><path d="M8.5 16.5l5 5 10-11" /></svg>
              <span><b>{d.title}</b> {d.body}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="band white-band">
        <h2 className="title">Projects of my own</h2>
        <div className="projects">
          {projects.map((p, i) => (
            <article key={p.title} className={tones[i]}>
              <div>
                <h3>{p.title}</h3>
                <p className="summary">{p.summary}</p>
                <p>{p.body}</p>
                <p>{p.stack}</p>
                {(p.site || p.link) && (
                  <p className="actions">
                    {p.site && <a className="button solid" href={p.site} {...out}>Meet him</a>}
                    {p.link && <a className={p.site ? "button" : "button solid"} href={p.link} {...out}>{p.site ? "See the code" : `${p.title} on GitHub`}</a>}
                  </p>
                )}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.alt} width={1400} height={p.height ?? 725} loading="lazy" />
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="band navy">
        <h2 className="title">Labels I use a lot</h2>
        <dl className="skills">
          {skills.map((s, i) => (
            <div key={s.title}>
              <dt>{s.title}</dt>
              <dd>
                <ul className={`labels l${i}`}>
                  {s.list.split(", ").map((x) => <li key={x}>{x[0].toUpperCase() + x.slice(1)}</li>)}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="training" className="band white-band">
        <h2 className="title">Also done: training</h2>
        <p className="degree"><b>B.E. in Computer Science</b><br />Jain College of Engineering and Research, Belagavi. 2021 to 2025, CGPA 7.40.</p>
        <div className="two lists">
          <Entries title="Certificates" list={certificates} />
          <Entries title="Job simulations on Forage" list={simulations} />
        </div>
      </section>
    </main>
    <footer id="contact" className="band">
      <div className="slot">
        <h2>Up next: your project</h2>
        <a href={mail}>shivmislankar2002@gmail.com</a>
      </div>
      <Elsewhere />
    </footer>
  </>
);

export default Page;
