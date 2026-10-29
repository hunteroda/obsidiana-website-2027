# TokenBridge 2027 project guidance

This repository is the development workspace for Obsidiana TokenBridge. The owner prefers agents to perform routine technical work and explain results in plain language.

## Environment

- Node.js 22 or newer. No runtime dependencies, database, API keys, or paid services are needed for this initial preview.
- Setup: `node setup.mjs`. Validate: `npm run check`. Preview: `npm run dev` (port 3000, or PORT). Build: `npm run build`.
- Run setup and checks after checkout. Keep package.json commands usable in Linux cloud environments and Windows.

## Source status and boundaries

- Root HTML pages are an anonymous public-site snapshot captured on 28 October 2026. tokenbridge.css and tokenbridge.js are the editable static preview assets; they do not automatically regenerate from PHP.
- Root PHP files, style.css, theme-obsidiana.css and theme-main.js are a read-only import of the active WordPress theme on the same date. theme-source-manifest.json records their original paths. `npm run theme:prepare` reconstructs the theme CODE directory in .theme-build/obsidiana/. It does not supply media, database, plugins or page assignments. Do not upload that directory to production without staging validation.
- Images/fonts remain hosted externally and require network access. Contact forms, third-party embeds and tracking are disabled in this preview. Do not claim those integrations work here.
- Keep the development label and noindex protections until a deliberate production release is authorized.
- Do not modify live WordPress, Hostinger settings, DNS, credentials, or repository permissions as a side effect of development. A production release needs an explicit deployment instruction and a tested rollback.
- Preserve the current website's transparent landing navigation, readable scrolled navigation, and accessible phone menu when changing design.
- Do not copy wp-config.php, credentials, private dossiers, investor information, title deeds, customer records or database dumps into Git.
- Preserve the imported theme's existing GPL-v2-or-later and author notices in style.css. Do not assert exclusive rights over third-party code or add a new repository-wide license without reviewing the applicable rights with the owner.
- Keep routine work in Git and small validation reports; avoid repeated ZIPs or dependency copies.

## Business accuracy

Do not invent asset ownership, audit results, completed transactions, token launches, partnerships, licensing, compliance status, guaranteed returns or automated yield capabilities. Existing public wording is a captured baseline, not independently verified evidence. Record proposed capabilities separately from implemented operations.
