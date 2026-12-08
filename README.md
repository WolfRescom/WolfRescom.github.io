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
- `assets/research/`: manuscript figures, with sources documented below. The images open at full size from each research entry.
- `assets/*woff2`: locally hosted fonts; see their included license files.

Commit and push changes to `main` to update the published site.

## Content decisions

The updated `personal_website_profile (1).md`, supplied resume, and two supplied manuscripts are the content sources. The site prioritizes graduate admissions: research and advisors appear before industry and engineering projects. Computer Science appears before Mathematics in the biography, headline, metadata, and share image. The updated profile supplies the 3.9 GPA, GausMem and SightBank results, authorship roles, submission statuses, Apple details, and campus involvement. The original profile/resume supply established contact links, graduation date, and existing general information.

INTrPrTr and MoPred are labeled as submitted to ICRA 2027 and HRI 2027, respectively, following the updated profile; neither is represented as accepted. SightBank is identified as a course research project, without presenting a target venue as a submission. The INTrPrTr manuscript supplies the exact paper title, author list, measured RTX 4090 latency, and baseline comparison context. Its reported 27.17% improvement is rounded to 27.2%. The MoPred manuscript supplies its title, author list, equal-contribution notation, and user-study context. GausMem remains labeled as an honors thesis without making a defense-date claim.

Missing headshots, public paper/code/project URLs, Google Scholar, and L3G-World details are omitted rather than shown as placeholder links. The resume is provided as a resume rather than relabeled as an academic CV.

### Figure sources

- `intrprtr-prediction.webp`: Figure 1, page 1 of `Motion_Prediction___NN_Paper___RA_L__ICRA_Option_ (6).pdf`. Shows pose and trajectory prediction.
- `mopred-hallway.webp`: Figure 4, page 6 of `Hallway_Passing_HRI (3).pdf`. Shows the study robot and hallway environment.

Figures were rendered directly from the supplied PDF image bounds and encoded as WebP. Research content is preserved, with captions attributed to the corresponding manuscript. Full draft PDFs are not included. GausMem and SightBank visuals are conceptual illustrations, not experimental results.

The private source profile is not part of this repository. There are no analytics, cookies, forms, or backend services.
