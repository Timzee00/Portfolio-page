# Zee_dev Portfolio V2

A static, multi-page portfolio that keeps the original site's HTML, CSS and vanilla JavaScript setup. It does not need a framework or build step.

## Pages

- `index.html`: homepage, 3D-inspired hero, featured work and short process preview
- `work.html`: draggable 3D project carousel, project filters and project collection
- `project.html?project=...`: project detail view for each item in the portfolio data
- `about.html`: studio story, process and capabilities
- `contact.html`: project enquiry form

## Local preview

Open `index.html` in a browser or serve this folder with any static file server.

## Updating work

Project titles, summaries, tags and detail copy are defined in the `PROJECTS` object in `script.js`. Add the matching project card to `work.html` to make it appear in the carousel and collection.

The contact form reuses the Formspree endpoint configured in the original portfolio. No private admin panel or browser-local project store is exposed to visitors.

## Motion and accessibility

The project carousel supports pointer dragging and keyboard arrow keys. The site includes a persistent light/dark toggle, a mobile navigation menu, keyboard focus styles and reduced-motion handling.

