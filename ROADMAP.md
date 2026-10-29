# TokenBridge next steps

## 1. Establish the cloud workspace

- Initial source, setup command, preview and validation: prepared in this repository.
- GitHub main branch: verify after the first upload.
- Cloud environment: retry its setup against the populated main branch; confirm checkout, setup, checks and preview in that environment. Local validation alone does not prove cloud setup succeeded.

## 2. Complete the editable website source

- Active obsidiana theme code was imported read-only on 28 October 2026; fourteen files are mapped in theme-source-manifest.json. Its existing license and author notices are preserved.
- Reconstruct the original code paths using `npm run theme:prepare`; review theme images, uploaded media and plugins before considering it a migration candidate.
- Keep wp-config.php, production credentials, database backups and private media outside Git.
- Review which content is theme-driven and which is stored in WordPress/Elementor. Do not assume static HTML changes automatically update Elementor.

## 3. Define the 2027 business offering

- Confirm target counterparties, services actually available, asset-verification process, scope of third-party partners, commercial model and inquiry flow with the owner.
- Review existing public claims against evidence before reusing them in revised marketing.
- Develop Home, Services, About and Contact around that confirmed offering.
- Keep confidential working dossiers in an access-controlled document store, not the website repository.

## 4. Validate in staging

- Choose a private preview/staging destination and confirm its cost before provisioning a paid service.
- Check desktop, tablet, phone, keyboard navigation and menu interactions.
- Test the real inquiry destination using agreed test data; verify privacy and analytics behavior.
- Prepare a concise release and rollback procedure for the chosen WordPress or static deployment.

## 5. Connect production publishing

- Choose whether to retain WordPress or replace it only after source inspection and owner review.
- Configure a restricted deployment credential using the hosting platform's secret store, never repository files.
- Publish only with a specific production release instruction. Do not change DNS or replace the live website during setup.

No wallet, token issuance, investment onboarding, document verification backend or yield automation is implemented by this starter.
