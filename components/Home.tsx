import Image from "next/image";
import Link from "next/link";
import { content, type Lang } from "@/lib/content";

export default function Home({ lang }: { lang: Lang }) {
  const { ui, profile, stats, cases, experience, skills } = content[lang];

  return (
    <div className="wrap">
      <header className="header mono">
        <div className="brand">
          {profile.name} <span>/ {profile.title}</span>
        </div>
        <nav className="nav" aria-label={ui.mainNav}>
          <a href="#work">{ui.nav.work}</a>
          <a href="#experience">{ui.nav.experience}</a>
          <a href="#contact">{ui.nav.contact}</a>
          <Link
            className="lang"
            href={ui.switchLang.href}
            hrefLang={ui.switchLang.lang}
            lang={ui.switchLang.lang}
            aria-label={ui.switchLang.label}
          >
            {ui.switchLang.text}
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow mono">● {profile.location}</div>
            <h1 className="display">
              {profile.headline[0]}
              <br />
              {profile.headline[1]}
            </h1>
            <p className="intro">{profile.intro}</p>
            <div className="actions mono">
              <a className="btn btn-primary" href="#work">
                {ui.readCases}
              </a>
              <a className="btn" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
          </div>
          <figure className="portrait">
            <Image
              src="/profile.jpg"
              alt={`${ui.portraitAlt} ${profile.name}`}
              width={960}
              height={1200}
              sizes="(max-width: 900px) 100vw, 320px"
              preload
            />
          </figure>
        </section>

        <section className="stats" aria-label={ui.highlights}>
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label mono">{s.label}</div>
            </div>
          ))}
        </section>

        <section id="work" className="section">
          <div className="section-head">
            <h2 className="display">{ui.selectedWork}</h2>
            <div className="note mono">{ui.workNote}</div>
          </div>
          {cases.map((c) => (
            <article className="case" key={c.id}>
              <div>
                <div className="case-tag mono">
                  {ui.caseLabel} {c.id} — {c.period}
                </div>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <dl className="spec">
                  <dt className="mono">{ui.roleLabel}</dt>
                  <dd>{c.role}</dd>
                  <dt className="mono">{ui.stackLabel}</dt>
                  <dd>{c.stack}</dd>
                  <dt className="mono">{ui.outcomeLabel}</dt>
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
            {ui.experience}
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
        <div className="eyebrow mono">{ui.contactLabel}</div>
        <a className="cta display" href={`mailto:${profile.email}`}>
          {ui.cta}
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
