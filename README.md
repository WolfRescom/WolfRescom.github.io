# Kunal Tiwari — personal website

A research-focused, responsive personal website. Plain HTML, CSS, and JavaScript; no build step, package installation, or external runtime dependencies.

## Preview locally

From this directory:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. Stop the server with Ctrl+C.

## Publish with GitHub Pages

The repository should be named `WolfRescom.github.io` under the `WolfRescom` GitHub account. In **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/(root)**. The public address will be <https://wolfrescom.github.io/>. The `.nojekyll` file tells Pages to serve the static files directly.

Official setup instructions: <https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>

## Edit content

- `index.html`: all visible copy, research, projects, links, page metadata, and last-updated text. Content stays readable with JavaScript disabled.
- `styles.css`: layout, colors, typography, responsive breakpoints, and print styling.
- `theme.js` / `script.js`: optional theme preference and current-section navigation.
- `assets/Kunal_Tiwari_Resume.pdf`: the supplied resume, copied without modification. Replace this file to update the download.
- `assets/spatial-scene.svg`: an original conceptual illustration, not a research result or project rendering.
- `assets/social-preview.png`: the image shown when sharing the website.
- `assets/*woff2`: locally hosted fonts; see their included license files.

Commit and push changes to `main` to update the published site.

## Content decisions

The supplied profile and resume are the content sources. The site prioritizes graduate admissions: research and advisors appear before industry and engineering projects. Missing headshots, project descriptions for L3G-World and SightBank, paper links, Google Scholar, and unresolved publication statuses are omitted. GausMem is labeled as an honors thesis, not a conference publication. Its December 2026 date comes from the profile; confirm the thesis title/status before application submission. The resume is provided as a resume rather than relabeled as an academic CV.

The private source profile is not part of this repository. There are no analytics, cookies, forms, or backend services.
