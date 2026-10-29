# Obsidiana TokenBridge 2027

Development workspace for the TokenBridge business and website.

## What is ready

- A six-page editable preview captured from the public TokenBridge website on **28 October 2026**.
- Local CSS and navigation JavaScript, a development server, validation, and static preview build.
- Agent instructions and a staged implementation roadmap.
- Fourteen code files imported from the active WordPress theme, with original file paths recorded in `theme-source-manifest.json`.

This is a **development preview**, not a new production deployment. The existing WordPress website remains on Hostinger. Theme code has been imported, but the repository does not contain Elementor database content, the media library, private business dossiers, or the WordPress database.

## Cloud environment settings

| Setting | Value |
| --- | --- |
| Repository | `hunteroda/obsidiana-website-2027` |
| Branch | `main` |
| Working directory | Repository root |
| Runtime | Node.js 22 or newer |
| Setup command | `node setup.mjs` |
| Validation | `npm run check` |
| Preview command | `npm run dev` |
| Preview port | `3000` |
| Build command | `npm run build` |
| Output | `dist/` — preview only |
| Required secrets | None |

No dependency installation is required. Standard `npm install` also works because there are no third-party dependencies.

## Working with an agent

Ask for a concrete change in ordinary language. For example:

> Read AGENTS.md and ROADMAP.md, run setup and checks, then show the current preview. Keep the live Hostinger website unchanged.

The agent should implement, validate, and show the result. You do not need to run Git or terminal commands yourself.

## Pages and editing

- `index.html`: Home
- `page-services.html`: Services
- `page-about.html`: About
- `page-contact.html`: Contact
- `page-terms-of-service.html`: Terms
- `page-privacy-policy-2.html`: Privacy
- `tokenbridge.css`: visual styles
- `tokenbridge.js`: navigation and scroll reveals

Images and fonts still load from their existing external URLs. Preview contact submissions and third-party embeds are disabled to avoid sending development activity to production. Public wording has been preserved as source material and has not been independently verified.

## Publishing status

GitHub stores the project source; it does not automatically publish changes to Hostinger. No auto-deployment is configured. See ROADMAP.md before importing WordPress source or choosing the production architecture.

## WordPress source

Edit the root PHP templates for WordPress changes. `theme-obsidiana.css` and `theme-main.js` are the original theme assets; `tokenbridge.css` and `tokenbridge.js` are separate preview copies with development protections. Run `npm run theme:prepare` to reconstruct the original code paths in `.theme-build/obsidiana/`. This output is not a complete website backup or a verified installable release: required theme images, uploaded media, page assignments, plugins and data still need staging validation.

The imported theme declares **GPL v2 or later** and credits its original author in `style.css`; those notices are preserved. Brand, media, copy and any future new code require their own rights assessment. No additional repository-wide license has been selected.
