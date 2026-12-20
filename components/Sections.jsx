import {
  profile, whatIDo, expertise, useCases,
  experience, credentials, hobbies, about,
} from "@/lib/content";
import { Icon } from "./Icons";
import { CarFront, BookOpen, LineChart, AppWindow, Workflow, Bot, Database, LifeBuoy } from "lucide-react";
import { BookCallButton } from "./Booking";
import { AnimatedHeadline, TiltPhoto } from "./Motion";

const hobbyIcon = { car: CarFront, book: BookOpen, chart: LineChart };
const svcIcon = { app: AppWindow, flow: Workflow, agent: Bot, data: Database, support: LifeBuoy };

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div>
          <div className="hero__chips">
            <span className="chip chip--live">Available for Opportunities &amp; Freelance</span>
            <span className="chip">Microsoft Power Platform · Azure · Agentic AI</span>
          </div>
          <p className="hero__greet">Hi, I'm <span className="hero__nm">{profile.name}</span>.</p>
          <AnimatedHeadline />
          <p className="hero__role">{profile.title} · {profile.location}</p>
          <p className="hero__sub">{profile.tagline}</p>
          <div className="hero__cta">
            <BookCallButton>Book a 30-min call <Icon name="arrow" size={16} /></BookCallButton>
            <a className="btn btn--ghost" href="#work">See my work</a>
          </div>
        </div>
        <TiltPhoto name={profile.name} />
      </div>
    </section>
  );
}

export function Mission() {
  return (
    <section className="mission" aria-label="Mission">
      <div className="wrap">
        <span className="mission__label">Mission</span>
        <p className="mission__text">{profile.mission}</p>
      </div>
    </section>
  );
}

export function WhatIDo() {
  return (
    <section className="section" id="what-i-do">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">What I do</p>
          <h2>End-to-end Power Platform delivery</h2>
          <p>{whatIDo.lead}</p>
        </div>
        <div className="grid g-3">
          {whatIDo.cards.map((c, i) => {
            const S = svcIcon[c.icon];
            return (
              <div className={"card svc" + (i % 2 ? " svc--2" : "")} key={c.title}>
                <div className="ic">{S ? <S size={22} strokeWidth={1.9} /> : <Icon name={c.icon} />}</div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  const overviewOrder = ["AI enhancement", "Microsoft Power Platform", "Business process automation", "Azure", "Programming Languages"];
  const overviewGroups = [...expertise].sort(
    (first, second) => overviewOrder.indexOf(first.group) - overviewOrder.indexOf(second.group),
  );

  return (
    <section className="section section--tint" id="expertise">
      <div className="wrap">
        <div className="expertise-intro">
          <div className="head">
            <p className="eyebrow">Tech expertise</p>
            <h2>The tools I build with</h2>
            <p>Grouped by where they sit in the stack, from low-code to code.</p>
          </div>
          <div className="expertise-overview">
            <div className="stack-visual" aria-hidden="true">
              {overviewGroups.map((group) => (
                <span className="stack-visual__layer" key={group.group} />
              ))}
            </div>
            <ul className="expertise-overview__list">
              {overviewGroups.map((group) => (
                <li key={group.group}>
                  <span>{group.group}</span>
                  <span className="expertise-overview__count">{group.items.length}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {expertise.map((g) => (
          <div className="exp-group" key={g.group}>
            <h3>{g.group}</h3>
            <div className="tiles">
              {g.items.map((it) => (
                <span className="tile" key={it.name}>
                  {it.logo
                    ? <span className="logoplate"><img src={it.logo} alt="" width="22" height="22" /></span>
                    : <span className="dot" />}
                  {it.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Selected work</p>
          <h2>Use cases</h2>
          <p>Enterprise work lives behind NDAs, so each is described by the problem it solved and how it was built, never by client name.</p>
        </div>
        <div className="cases">
          {useCases.map((c) => (
            <details className="case" key={c.title} name="use-cases">
              <summary className="case__summary">
                {c.image && <img src={c.image} alt="" width="128" height="96" loading="lazy" />}
                <span className="case__summary-copy">
                  <span className="tag">{c.tag}</span>
                  <strong>{c.title}</strong>
                </span>
                <span className="case__toggle" aria-hidden="true" />
              </summary>
              <div className="case__expanded">
                {c.image && <img className="case__expanded-image" src={c.image} alt={c.title} width="640" height="400" loading="lazy" />}
                <div className="case__expanded-copy">
                  <span className="tag">{c.tag}</span>
                  <h3>{c.title}</h3>
                  <p className="blurb">{c.body}</p>
                  {c.metrics && c.metrics.length > 0 && (
                    <div className="metrics">
                      {c.metrics.map((m, i) => (
                        <div key={i}><div className="m">{m.value}</div><div className="c">{m.label}</div></div>
                      ))}
                    </div>
                  )}
                  <div className="stack">{c.stack.map((s) => <b key={s}>{s}</b>)}</div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section section--tint" id="experience">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Experience</p>
          <h2>Where I've delivered</h2>
        </div>
        <div className="orgs">
          {experience.map((o) => (
            <div className="org" key={o.company}>
              <div className="logo"><img src={o.logo} alt={o.company} width="112" height="112" /></div>
              <div className="co">{o.company}</div>
              <div className="role">{o.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Credentials() {
  const cls = (issuer) => issuer.includes("GitHub") ? "cred cred--gh" : issuer.includes("Claude") ? "cred cred--ai" : "cred";
  return (
    <section className="section" id="credentials">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Credentials</p>
          <h2>Certifications</h2>
          <p>Microsoft Power Platform and AI, GitHub, and the full Anthropic Claude track.</p>
        </div>
        <div className="creds">
          {credentials.map((col) => (
            <div className="cred-col" key={col.issuer}>
              <h3>{col.issuer}</h3>
              {col.items.map((it) => (
                <details className={cls(col.issuer)} key={it.code} name="credentials">
                  <summary className="cred-summary">
                    {it.logo
                      ? <span className="badge badge--logo"><img src={it.logo} alt="" width="40" height="40" loading="lazy" /></span>
                      : <span className="badge">{it.code}</span>}
                    <span className="t">{it.name}<span className="code">{it.code}</span></span>
                  </summary>
                  <div className="cred__detail">
                    <p>Issued by {col.issuer.split(" — ")[0]}</p>
                    {it.verifyUrl && (
                      <a className="btn btn--primary" href={it.verifyUrl} target="_blank" rel="noopener noreferrer">
                        Verify this credential <Icon name="arrow" size={16} />
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section section--tint about" id="about">
      <div className="wrap">
        <div className="about__img"><img src="casual.jpg" alt={profile.name} width="800" height="1000" /></div>
        <div className="about__text">
          <p className="eyebrow">About me</p>
          <h2 style={{ margin: "14px 0 18px" }}>A bit about me</h2>
          {about.map((para, i) => (
            <p key={i} style={{ marginBottom: i < about.length - 1 ? "14px" : 0 }}>{para}</p>
          ))}
          <div className="hobbies">
            {hobbies.map((h) => {
              const H = hobbyIcon[h.icon];
              return (
                <div className="hobby" key={h.title}><div className="ic"><H size={18} strokeWidth={2} /></div><span>{h.title}</span></div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const yr = new Date().getFullYear();
  return (
    <footer className="site-foot">
      <div className="wrap">
        <a className="brand brand--foot" href="#home">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 120 120" width="28" height="28" role="img">
              <defs>
                <linearGradient id="afShieldFoot" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3A54D6" /><stop offset="1" stopColor="#0FB5AE" />
                </linearGradient>
              </defs>
              <path d="M60 12 L102 26 V62 Q102 92 60 110 Q18 92 18 62 V26 Z" fill="url(#afShieldFoot)" />
              <text x="60" y="68" textAnchor="middle" fill="#fff"
                style={{ fontFamily: "var(--font-display)", fontSize: "33px", fontWeight: 800, letterSpacing: "1px" }}>AF</text>
              <g stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity="0.9">
                <line x1="60" y1="80" x2="60" y2="89" /><line x1="55" y1="84.5" x2="65" y2="84.5" />
                <line x1="56.6" y1="81.1" x2="63.4" y2="87.9" /><line x1="63.4" y1="81.1" x2="56.6" y2="87.9" />
              </g>
            </svg>
          </span>
          <span className="brand__logo">alam<span>forge</span></span>
        </a>
        <span>© {yr} {profile.name} · Built in {profile.location}</span>
      </div>
    </footer>
  );
}
