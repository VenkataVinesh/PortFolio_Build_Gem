// Every page of the site, rendered to plain HTML at build time. No script runs in the browser
// except the old-link redirect.
import { renderToStaticMarkup } from 'react-dom/server'
import { projects, projectDetails, skills, experience, certification } from '../data.js'
import {
  about, asset, building, education, featured, goal, languages, links, more, profile, sentence, where,
} from './content.js'
import curve from './curve.json'
import { oldRoute } from './redirect.js'

const origin = 'https://venkatavinesh.github.io'
const name = profile.name

function Links() {
  return (
    <nav className="links" aria-label="Contact and résumé">
      {links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
    </nav>
  )
}

function Contact() {
  return (
    <footer>
      <h2 id="contact">Contact</h2>
      <p>{where}</p>
      <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <Links />
    </footer>
  )
}

const W = 1000
const H = 150
const x = (episode) => (Math.log(episode / 20) / Math.log(1000 / 20)) * W
const y = (reward) => 4 + ((3 - reward) / 42) * (H - 8)
const line = curve.q_learning.map(([e, r], i) => `${i ? 'L' : 'M'}${x(e).toFixed(1)} ${y(r).toFixed(1)}`).join('')

function Home() {
  return (
    <main className="home">
      <header>
        <h1>{name}</h1>
        <p className="goal">{goal}</p>
        <p className="sentence">{sentence}</p>
        <Links />
      </header>

      <figure className="curve">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img"
          aria-label="Reward per episode for a Q-learning agent, rising from about minus 36 to about plus 2 over 1,000 episodes.">
          <line x1="0" x2={W} y1={y(3)} y2={y(3)} className="best" />
          <path d={line} />
        </svg>
        <figcaption className="quiet">
          A Q-learning agent learning a 5×5 grid. Reward per episode, mean of 10 seeds, log scale. Dashed: the best
          possible score. From my <a href={asset('./work/rl/')}>Reinforcement Learning Lab</a>.
        </figcaption>
      </figure>

      <section aria-labelledby="work">
        <h2 id="work">Selected work</h2>
        {featured.map((p) => (
          <article key={p.name}>
            <div>
              <h3>{p.name}</h3>
              <p className="quiet">{p.tag}</p>
              <p className="problem">{p.problem}</p>
              <div className="proj-links">
                {p.links.map((l) => <a key={l.label} href={l.href}>{l.label}<span className="sr"> for {p.name}</span></a>)}
              </div>
            </div>
            <div className="result">
              <p className="figure">{p.figure}</p>
              <p>{p.result}</p>
              <p className="quiet">{p.label}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="more" aria-labelledby="more">
        <h2 id="more">More work</h2>
        <ul>
          {more.map((m) => (
            <li key={m.name}>
              <a href={m.href}>{m.name}</a>
              <span>{m.line}</span>
            </li>
          ))}
        </ul>
        <h3>Currently building</h3>
        <p>{building}</p>
      </section>

      <section className="about" aria-labelledby="about">
        <h2 id="about">About</h2>
        <p>{about}</p>
        <dl>
          {education.map((e) => (
            <div key={e.school}>
              <dt>{e.school}</dt>
              <dd>{e.award}. {e.period}</dd>
            </div>
          ))}
          <div>
            <dt>Languages</dt>
            <dd>{languages.map((l) => `${l.name} (${l.level})`).join(', ')}</dd>
          </div>
        </dl>
        <p className="next"><a href={asset('./about/')}>Skills, coursework and leadership</a></p>
      </section>

      <Contact />
    </main>
  )
}

function Top() {
  return (
    <nav className="top" aria-label="Site">
      <a href={asset('./')}>{name}</a>
      <span className="quiet">{goal}</span>
    </nav>
  )
}

function Figures({ items, label }) {
  return (
    <div className="results">
      {label && <p className="data-label">{label}</p>}
      {items.map((m) => (
        <div key={m.v}>
          <p className="figure">{m.v}</p>
          <p>{m.k}</p>
          {m.sub && <p className="quiet">{m.sub}</p>}
        </div>
      ))}
    </div>
  )
}

const small = (s) => (s.small ? `${asset(s.small)} 800w, ${asset(s.src)} ${s.w}w` : undefined)

function Case({ project }) {
  const d = projectDetails[project.id]
  const [first, ...shots] = project.screenshots ?? []
  const image = (s, eager) => (
    <figure key={s.src}>
      <img src={asset(s.src)} srcSet={small(s)} sizes={s.small ? '(max-width: 62rem) 100vw, 59rem' : undefined}
        width={s.w} height={s.h} alt={s.alt} loading={eager ? undefined : 'lazy'} />
    </figure>
  )
  return (
    <main className="case">
      <Top />
      <header>
        <h1>{project.name}</h1>
        <p className="kind">{project.kind}. {project.period}</p>
        <p className="lede">{d.problem}</p>
        <div className="proj-links">
          {project.demo && <a href={project.demo}>Live demo</a>}
          {project.repo && <a href={project.repo}>Code</a>}
          {project.codePrivate && <span className="quiet">Code is private (lab project). Details on request.</span>}
        </div>
      </header>

      {d.results ? (
        <>
          <section aria-labelledby="real">
            <h2 id="real">Measured on the real sensor</h2>
            <Figures items={d.results.real} />
          </section>
          <section aria-labelledby="sim">
            <h2 id="sim">Simulated benchmark</h2>
            <Figures items={d.results.simulated} label="Simulated" />
            <p className="note">{d.results.runtime}</p>
          </section>
        </>
      ) : project.metrics && (
        <section aria-label="Results">
          <Figures items={project.metrics} label={project.metricsTag} />
        </section>
      )}
      {project.dataNote && !project.metricsTag && <p className="data-label">{project.dataNote}</p>}

      {first && image(first, true)}
      {shots.map((s) => image(s))}

      <section aria-labelledby="build">
        <h2 id="build">{d.buildLabel ?? 'How it works'}</h2>
        {d.teamNote && <p className="note">{d.teamNote}</p>}
        <ol>{d.build.map((b) => <li key={b}>{b}</li>)}</ol>
      </section>

      {d.evaluation && (
        <section aria-labelledby="eval">
          <h2 id="eval">Evaluation</h2>
          {project.phishing && (
            <table>
              <caption>50 scam emails from the TCS challenge</caption>
              <thead><tr><th scope="col">Setup</th><th scope="col">Suspicious</th><th scope="col">Uncertain</th><th scope="col">No indicators</th></tr></thead>
              <tbody>
                {project.phishing.map(([setup, ...counts]) => (
                  <tr key={setup}><th scope="row">{setup}</th>{counts.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          )}
          <ul>{d.evaluation.map((e) => <li key={e}>{e}</li>)}</ul>
        </section>
      )}

      {d.outcome && (
        <section aria-labelledby="outcome">
          <h2 id="outcome">What it showed</h2>
          <p className="note">{d.outcome}</p>
        </section>
      )}

      <section aria-labelledby="limits">
        <h2 id="limits">{d.limitsLabel ?? 'Limits'}</h2>
        <ul>{d.limits.map((l) => <li key={l}>{l}</li>)}</ul>
        <p className="quiet built">Built with {project.tech.join(', ')}.</p>
      </section>

      <Contact />
    </main>
  )
}

function About() {
  return (
    <main className="case">
      <Top />
      <header><h1>Background</h1></header>
      <section aria-labelledby="skills">
        <h2 id="skills">Skills</h2>
        <dl>
          {skills.map((s) => (
            <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(', ')}</dd></div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="study">
        <h2 id="study">Studies</h2>
        <dl>
          {education.map((e) => (
            <div key={e.school}><dt>{e.school}, {e.programme}</dt><dd>{e.note}</dd></div>
          ))}
          <div>
            <dt>{certification.name}</dt>
            <dd>{certification.issuer}, {certification.instructor}. {certification.date}. Credential {certification.credentialId}</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="lead">
        <h2 id="lead">Leadership and teams</h2>
        <dl>
          {experience.map((e) => (
            <div key={e.role}><dt>{e.role}, {e.org}</dt><dd>{e.period}. {e.note}</dd></div>
          ))}
        </dl>
      </section>
      <Contact />
    </main>
  )
}

function NotFound() {
  return (
    <main className="case">
      <Top />
      <header>
        <h1>Page not found</h1>
        <p className="lede"><a href={asset('./')}>Go to the home page</a></p>
      </header>
    </main>
  )
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name,
  familyName: 'Atluri',
  alternateName: ['Venkat Vinesh', 'Venkata Vinesh Kumar Reddy'],
  url: `${origin}/PortFolio_Build_Gem/`,
  jobTitle: 'ML / AI engineering intern (seeking)',
  email: `mailto:${profile.email}`,
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
  sameAs: [profile.github, profile.linkedin],
}

function head({ title, description, path, image, home }) {
  const url = origin + asset(`./${path}`)
  const card = origin + asset(image ?? './og-image.jpg')
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={card} />
      <meta name="twitter:card" content="summary_large_image" />
      {home && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />}
      {home && (
        <script dangerouslySetInnerHTML={{ __html: `${oldRoute};var to=oldRoute(location.hash,${JSON.stringify(asset('./'))});if(to)location.replace(to)` }} />
      )}
    </>,
  )
}

const firstSentence = (text) => text.slice(0, text.indexOf('. ') + 1) || text

export const pages = [
  {
    path: '',
    title: `${name} | AI/ML engineering intern`,
    description: `${goal}. Projects in LLM applications, signal processing and time-series forecasting, with results labelled real or simulated. ${profile.seeking.where}`,
    home: true,
    body: <Home />,
  },
  { path: 'about/', title: `Background | ${name}`, description: 'Skills, studies and leadership.', body: <About /> },
  ...projects.filter((p) => projectDetails[p.id]).map((p) => ({
    path: `work/${p.id}/`,
    title: `${p.name} case study | ${name}`,
    description: firstSentence(projectDetails[p.id].problem),
    image: p.screenshots?.[0].src,
    body: <Case project={p} />,
  })),
  { path: '404.html', title: `Page not found | ${name}`, description: 'This page does not exist.', body: <NotFound /> },
]

export const render = (template, page) =>
  template.replace('<!--head-->', () => head(page)).replace('<!--page-->', () => renderToStaticMarkup(page.body))
