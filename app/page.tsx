import Image from "next/image";
import { cases, experience, profile, skills, stats } from "@/lib/content";

export default function Home() {
  return (
    <div className="wrap">
      <header className="header mono">
        <div className="brand">
          {profile.name} <span>/ {profile.title}</span>
        </div>
        <nav className="nav" aria-label="Main">
          <a href="#work">01 Work</a>
          <a href="#experience">02 Experience</a>
          <a href="#contact">03 Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-top">
            <div className="eyebrow mono">● {profile.location}</div>
            <h1 className="display">
              {profile.headline[0]}
              <br />
              {profile.headline[1]}
            </h1>
          </div>
          <div className="hero-body">
            <div className="hero-copy">
              <p className="intro">{profile.intro}</p>
              <div className="actions mono">
                <a className="btn btn-primary" href="#work">
                  Read the case studies →
                </a>
                <a className="btn" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
            </div>
            <figure className="portrait">
              <Image
                src="/profile.jpg"
                alt={`Portrait of ${profile.name}`}
                width={960}
                height={1200}
                sizes="(max-width: 760px) 100vw, 280px"
                preload
              />
            </figure>
          </div>
        </section>

        <section className="stats" aria-label="Highlights">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label mono">{s.label}</div>
            </div>
          ))}
        </section>

        <section id="work" className="section">
          <div className="section-head">
            <h2 className="display">Selected work</h2>
            <div className="note mono">Client work is private — these are write-ups, not code.</div>
          </div>
          {cases.map((c) => (
            <article className="case" key={c.id}>
              <div>
                <div className="case-tag mono">
                  Case {c.id} — {c.period}
                </div>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <dl className="spec">
                  <dt className="mono">Role</dt>
                  <dd>{c.role}</dd>
                  <dt className="mono">Stack</dt>
                  <dd>{c.stack}</dd>
                  <dt className="mono">Outcome</dt>
                  <dd>{c.outcome}</dd>
                </dl>
              </div>
              <figure className="figure mono">
                {c.image ? <img src={c.image} alt={c.imageLabel} /> : c.imageLabel}
              </figure>
            </article>
          ))}
        </section>

        <section id="experience" className="section">
          <h2 className="display" style={{ marginBottom: 40 }}>
            Experience
          </h2>
          <div className="rows">
            {experience.map((e) => (
              <div className="row" key={e.when + e.company}>
                <div className="when mono">{e.when}</div>
                <div className="role">{e.role}</div>
                <div>{e.company}</div>
              </div>
            ))}
          </div>
          <ul className="tags mono">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="eyebrow mono">03 — Contact</div>
        <a className="cta display" href={`mailto:${profile.email}`}>
          Let&apos;s build something →
        </a>
        <div className="foot mono">
          <span>{profile.email}</span>
          <span>
            <a href={profile.linkedin}>LinkedIn</a> · <a href={profile.github}>GitHub</a>
          </span>
          <span className="muted">{profile.languages}</span>
        </div>
      </footer>
    </div>
  );
}
