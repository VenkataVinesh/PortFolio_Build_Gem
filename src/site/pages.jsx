// Every page of the site, rendered to plain HTML at build time. No script runs in the browser
// except the old-link redirect.
import { renderToStaticMarkup } from 'react-dom/server'
import { projects, projectDetails, skills, experience, certification, resumes } from '../data.js'
import {
  about, asset, building, coreSkills, education, featured, goal, languages, links, more, profile, sentence, where,
} from './content.js'
import curve from './curve.json'
import { oldRoute } from './redirect.js'

const origin = 'https://venkatavinesh.github.io'
const name = profile.name

function Links() {
  return (
    <nav className="links" aria-label="Contact and résumé">
      {links.map((l) => <a key={l.label} href={l.href} lang={l.lang}>{l.label}</a>)}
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

const phishing = projects.find((p) => p.id === 'vigiloop').phishing
const rulesOnly = phishing[0][1]
const withModel = phishing[1][1]
const total = phishing[0][1] + phishing[0][2] + phishing[0][3]

function Squares() {
  return (
    <figure className="squares">
      <h2>VigiLoop on 50 scam emails</h2>
      <div className="grid" role="img"
        aria-label={`Of ${total} scam emails, rules alone marked ${rulesOnly} as suspicious. Adding the Apertus model marked ${withModel}.`}>
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < rulesOnly ? 'rules' : i < withModel ? 'model' : ''} style={{ '--i': i }} />
        ))}
      </div>
      <figcaption>
        <p><span className="key rules" /> {rulesOnly} of {total} scam emails marked suspicious by rules alone</p>
        <p><span className="key model" /> {withModel - rulesOnly} more when the Apertus model also reads them</p>
        <p className="quiet">
          VigiLoop on the TCS hackathon set. All were scams, so this cannot measure false alarms, and we adjusted the
          rules after seeing them.
        </p>
      </figcaption>
    </figure>
  )
}

const Tags = ({ items, label = 'Tools' }) => <ul className="tags" aria-label={label}>{items.map((t) => <li key={t}>{t}</li>)}</ul>

const sections = [['work', 'Best work'], ['more', 'All projects'], ['resume', 'Résumé'], ['contact', 'Contact']]

function Home() {
  return (
    <div className="home">
      <header className="rail">
        <p className="name">{name}</p>
        <h1>{goal}</h1>
        <p className="sentence">{sentence}</p>
        <Links />
        <p className="where">{where}</p>
        <nav className="jump" aria-label="On this page">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </header>

      <main>
        <div className="core">
          <Tags items={coreSkills} label="Core skills" />
        </div>
        <Squares />

        <section aria-labelledby="work">
          <h2 id="work">Best work</h2>
          {featured.map((p) => (
            <article key={p.name}>
              <p className="figure">{p.figure}</p>
              <p className="result">{p.result}</p>
              <p className="quiet">{p.label}</p>
              <h3>{p.name} <span className="quiet">{p.tag}</span></h3>
              <p>{p.problem}</p>
              <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.shot && (
                <img src={asset(p.shot.small)} width={p.shot.w} height={p.shot.h} alt={p.shot.alt} loading="lazy" />
              )}
              <Tags items={p.tech} />
              <div className="proj-links">
                {p.links.map((l) => <a key={l.label} href={l.href}>{l.label}<span className="sr"> for {p.name}</span></a>)}
              </div>
            </article>
          ))}
        </section>

        <section aria-labelledby="more">
          <h2 id="more">All projects</h2>
          {more.map((p) => (
            <article key={p.id} className="brief">
              <h3>{p.name}</h3>
              <p className="quiet">{p.kind}. {p.period}</p>
              <p>{p.summary}</p>
              {p.metrics && (
                <p className="metric">
                  <strong>{p.metrics[0].v}</strong> {p.metrics[0].k}
                  {p.metricsTag && <span className="quiet"> ({p.metricsTag})</span>}
                </p>
              )}
              <Tags items={p.tech} />
              <div className="proj-links">
                {p.repo && <a href={p.repo}>Code<span className="sr"> for {p.name}</span></a>}
                <a href={p.href}>Case study<span className="sr"> for {p.name}</span></a>
              </div>
            </article>
          ))}
          <article className="brief">
            <h3>Currently building</h3>
            <p>{building}</p>
          </article>
        </section>

        <section aria-labelledby="resume">
          <h2 id="resume">Résumé</h2>
          <p>{about}</p>
          <p className="downloads">
            {resumes.map((r) => (
              <a key={r.lang} href={asset(r.file)} download={r.download}>Download PDF, {r.label}</a>
            ))}
          </p>

          <h3>Education</h3>
          <dl>
            {education.map((e) => (
              <div key={e.school}>
                <dt>{e.school}</dt>
                <dd>{e.award}. {e.programme}. {e.period}</dd>
                <dd>{e.note}</dd>
              </div>
            ))}
          </dl>

          <h3>Skills</h3>
          <dl>
            {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(', ')}</dd></div>)}
          </dl>

          <h3>Leadership and teams</h3>
          <dl>
            {experience.map((e) => (
              <div key={e.role}><dt>{e.role}, {e.org}</dt><dd>{e.period}. {e.note}</dd></div>
            ))}
          </dl>

          <h3>Certification and languages</h3>
          <dl>
            <div>
              <dt>{certification.name}</dt>
              <dd>{certification.issuer}, {certification.instructor}. {certification.date}. Credential {certification.credentialId}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{languages.map((l) => `${l.name} (${l.level})`).join(', ')}</dd>
            </div>
          </dl>
        </section>

        <Contact />
      </main>
    </div>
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

const W = 1000
const H = 150
const x = (episode) => (Math.log(episode / 20) / Math.log(1000 / 20)) * W
const y = (reward) => 4 + ((3 - reward) / 42) * (H - 8)
const line = curve.q_learning.map(([e, r], i) => `${i ? 'L' : 'M'}${x(e).toFixed(1)} ${y(r).toFixed(1)}`).join('')

function Curve() {
  return (
    <figure className="curve">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img"
        aria-label="Reward per episode for a Q-learning agent, rising from about minus 36 to about plus 2 over 1,000 episodes.">
        <line x1="0" x2={W} y1={y(3)} y2={y(3)} className="best" />
        <path d={line} />
      </svg>
      <figcaption className="quiet">
        Q-learning reward per episode, mean of 10 seeds, log scale. Dashed: the best possible score.
      </figcaption>
    </figure>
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

      {project.id === 'rl' && <Curve />}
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
