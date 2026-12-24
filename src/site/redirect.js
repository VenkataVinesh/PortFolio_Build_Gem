// Old links were hash routes (#/p/veltrix). Returns where each one lives now.
export function oldRoute(hash, base) {
  if (!hash.startsWith('#/')) return null
  const path = hash.slice(2).replace(/\/$/, '')
  const project = /^p\/([a-z-]+)$/.exec(path)?.[1]
  if (project) return project === 'maintenance-copilot' ? `${base}#more` : `${base}work/${project}/`
  const pages = { work: '#work', contact: '#contact', about: 'about/', resume: 'resume-en.pdf' }
  return base + (Object.hasOwn(pages, path) ? pages[path] : '')
}
