# Portfolio

Personal site of **Venkata Vinesh Kumar Reddy Atluri**, live at
[venkatavinesh.github.io/PortFolio_Build_Gem](https://venkatavinesh.github.io/PortFolio_Build_Gem/).

Every page is plain HTML rendered at build time. The only script in the browser sends old `#/` links to their new addresses.

```bash
npm install
npm run dev      # http://localhost:5173/PortFolio_Build_Gem/
npm test
npm run lint
npm run build    # -> dist/
```

| File | What it holds |
|---|---|
| `src/data.js` | Projects, case studies, education, skills |
| `src/site/content.js` | Home page copy |
| `src/site/pages.jsx` | Page layouts, titles and link previews |
| `src/site/site.css` | All styling |
| `src/site/curve.json` | Q-learning curve from the Reinforcement Learning Lab, mean of 10 seeds, 20-episode smoothing |
| `vite.config.js` | Turns the pages into HTML files |

**Rule for this repo:** every claim must trace to code, a README or a document. Label simulated or synthetic data.

The résumé PDFs in `public/` are built in a private repository and copied here by hand.
