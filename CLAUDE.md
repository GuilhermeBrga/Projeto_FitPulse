# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Fit Pulse is a static multi-page website for a fictional gym ("Acadêmia"), built as an academic
group project (credited in `loginPage/index.html` footer: Arthur, Braule, Fernando, Guilherme, Lucas).
There is no build tooling, package manager, or test suite — it's plain HTML/CSS/vanilla JS, with
Bootstrap 5.3.3 pulled from a CDN on the pages that use it (login, matricula, portalSAC, acessoFitPulseUser).

## Running the site

There is no dev server or build step. Open an `index.html` file directly in a browser, or serve the
repo root with any static file server (e.g. `npx serve .` / VS Code Live Server) so that the
root-absolute asset paths (see below) resolve correctly.

## Architecture

Each top-level folder is a standalone page with its own `index.html`, `style.css`, and (sometimes)
`script.js` — there is no shared layout system, template engine, or component reuse. Common UI
(header/nav, footer, "box-produtos" plan cards, modals) is duplicated by copy-paste across pages
rather than factored out.

- `homePage/` — public landing page (hero carousel, plan pricing cards, "conheça"/about section,
  contact section). `script.js` drives the CSS-radio-button carousel (auto-advance via `setInterval`
  plus manual `label[for=radioN]` controls) and the mobile nav menu toggle (`menuShow()`).
- `loginPage/` — Bootstrap-based login form; "ENTRAR" links straight into `acessoFitPulseUser`
  (there is no real authentication — it's a static prototype).
- `matricula/` — signup/enrollment form (Bootstrap), submits to a success modal (no real backend).
- `acessoFitPulseUser/` — the logged-in user dashboard (workout plan, payments, workouts, plan info).
  Uses Bootstrap modal for the logout confirmation. `script.js` closes the sidebar-style option
  buttons when a click lands outside them (`mousedown` + `.botao-opcao` containment check).
- `portalSAC/` — "fale conosco" contact form (Bootstrap), submits to a thank-you modal.
- `duvidasUser/` — static FAQ page.
- `assets/` — shared images/icons/SVGs referenced by every page (carousel slides, header logo,
  sidebar icons, social icons, human photography).

### Path conventions (important)

Nearly every asset, stylesheet, and internal link is a **root-absolute path prefixed with
`/trabalhoAcademia/`** (e.g. `/trabalhoAcademia/assets/header/logo_sem_fundo.png`,
`/trabalhoAcademia/loginPage/index.html`), matching how the site is deployed as a GitHub Pages
project site at `/trabalhoAcademia/`. When adding new links, assets, or stylesheet/script tags,
follow this same `/trabalhoAcademia/<folder>/...` pattern rather than relative paths, or the page
will break when deployed. A couple of existing references are already inconsistent/broken (e.g.
`acessoFitPulseUser/index.html` loads its script from `/trabalhoAcademia/acessoFitPulse/script.js`,
missing the trailing `User`, and `matricula/index.html` references a `script.js` that doesn't exist
in that folder) — be aware of this when touching those pages.

### Styling conventions

- Brand palette, reused via inline `style="..."` attributes and in each page's own `style.css`:
  dark navy `#05121A`, orange accent `#F24405`, off-white `#fdfdfd`.
- Pages that use Bootstrap pull it from the jsdelivr CDN with SRI hashes (`bootstrap@5.3.3`) rather
  than being bundled; `homePage` and `duvidasUser` do not use Bootstrap and rely purely on custom CSS.
- Content is in Brazilian Portuguese (pt-br); keep new UI text consistent with that.
