# Rawan Almahoozi — Portfolio

Static site: plain HTML, CSS and JavaScript. No build step and no dependencies.

## Structure

```
index.html                  Homepage (hero, overview, projects, journey, skills, education, contact)
projects/
  neuroreview.html          One page per project
  uniguide.html
  medication-tracker.html
  news-api.html
  iot-security.html
assets/
  css/style.css             All styles; colours and fonts are set at the top in :root
  js/main.js                Theme toggle, mobile menu, nav highlight, scroll reveal, screenshot lightbox
  img/<project>/*.webp      Screenshots
  img/favicon.svg
```

## Common edits

- **Change colours:** edit the variables at the top of `assets/css/style.css` (light theme in `:root`, dark theme in `:root[data-theme="dark"]`).
- **Add a screenshot to a project page:** put the image in `assets/img/<project>/` and add
  ```html
  <figure><a class="shot" href="../assets/img/<project>/name.webp"><img src="../assets/img/<project>/name.webp" width="W" height="H" alt="What it shows" loading="lazy"></a><figcaption>Caption</figcaption></figure>
  ```
  Every `a.shot` on a page joins the lightbox automatically.
- **Add a project:** copy one of the files in `projects/`, change its content, then add a tile for it in the `#projects` section of `index.html`, and update the "Next project" links.
- **UniGuide live link:** when it's deployed, add an `Open live app ↗` button in the `p-actions` block of `projects/uniguide.html` and remove the "Live version coming soon" label.

## Future AI assistant

`index.html` has a comment in the header (`header-tools`) where the "Ask about Rawan" button will go.

## Deploying on GitHub Pages

Copy everything in this folder into the repository that serves the site (keeping the folder structure), commit and push. The site works from any folder because all links are relative.
