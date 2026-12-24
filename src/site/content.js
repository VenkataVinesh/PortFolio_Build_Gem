// Home page copy. Facts come from ../data.js.
import { profile, projects, education, languages, resumes } from '../data.js'

export { profile, education, languages, resumes }

export const goal = 'AI/ML engineering intern, 6 months from March 2027'
export const sentence =
  'Final-year computer science student. I build machine learning systems end to end and say plainly what they cannot do.'

// Files in public/ are written as './x' in data.js; this makes them work from any page.
export const asset = (path) => (import.meta.env?.BASE_URL ?? '/') + path.replace('./', '')

export const links = [
  { label: 'Résumé', href: asset(resumes[0].file) },
  { label: 'CV (français)', lang: 'fr', href: asset(resumes[1].file) },
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Email', href: `mailto:${profile.email}` },
]

const byId = Object.fromEntries(projects.map((p) => [p.id, p]))
const study = (id) => asset(`./work/${id}/`)

export const featured = [
  {
    name: 'VigiLoop',
    points: byId.vigiloop.highlights,
    tech: byId.vigiloop.tech,
    tag: 'Independent hackathon prototype, Dec 2026',
    problem: 'Scams change faster than warnings spread. VigiLoop checks a message and helps warn the next person. I worked on the backend, AI and integration.',
    figure: '0',
    result: 'false alarms on 4,493 legitimate English SMS',
    label: 'Rules only. 1,476 of those messages came back uncertain.',
    links: [{ label: 'Code', href: byId.vigiloop.repo }, { label: 'Case study', href: study('vigiloop') }],
  },
  {
    name: 'Veltrix',
    points: [byId.veltrix.highlights[0], byId.veltrix.highlights[3], 'Ridge regression and gradient-boosted stumps benchmarked, then cut'],
    tech: byId.veltrix.tech,
    tag: 'Market analytics terminal',
    problem: 'Most market tools give you a number and ask you to trust it. This one shows how it got there.',
    figure: '94.75%',
    result: 'coverage for a 95% prediction interval',
    label: '1,500 walk-forward calls. Price direction scored 50.2%, so no edge there.',
    shot: byId.veltrix.screenshots[0],
    links: [
      { label: 'Code', href: byId.veltrix.repo },
      { label: 'Live demo', href: byId.veltrix.demo },
      { label: 'Case study', href: study('veltrix') },
    ],
  },
  {
    name: 'PRECITEC peak detection',
    points: byId.precitec.highlights.slice(1),
    tech: byId.precitec.tech,
    tag: 'LTDS lab, École Centrale de Lyon. Team of 4',
    problem: 'When two surfaces are very close, the sensor software reports one wrong height. My part was the detector.',
    figure: '120/120',
    result: 'glass-slide channels with exactly 2 surfaces found',
    label: 'Real sensor. The old Gaussian method found 4. Code is private.',
    links: [{ label: 'Case study', href: study('precitec') }],
  },
]

// Every other finished project, in the order they are listed.
export const more = ['triagemate', 'asset', 'rl', 'portfolio', 'weather'].map((id) => ({
  ...byId[id],
  href: study(id),
}))

export const building = 'Maintenance Copilot: an agent for industrial compressor maintenance. No results to show yet.'

export const about =
  'I am at Mahindra University in Hyderabad and spending my final year at École Centrale de Lyon, on the Lyon Centrale Digital Lab programme. I work on signal processing, time-series forecasting and applications of language models.'

export const where = `Based in Lyon. Available 1 March to 31 August 2027. ${profile.seeking.where} ${profile.seeking.note}`

// The words a recruiter scans for. Each appears in the full skills list on the same page.
export const coreSkills = ['Python', 'PyTorch', 'FastAPI', 'TypeScript', 'React', 'Docker', 'Time-series forecasting', 'Signal processing', 'LLM pipelines']
