# Haengbokki company profile — revision notes

This source was revised to follow `Brief Revisi Company Profile Web Haengbokki` (25 Nov 2026).

## Implemented
- Rebuilt the homepage as a company profile with the requested ten-section sequence.
- Replaced the previous header with a sticky responsive navigation and scrollspy.
- Header navigation scrolls to Tentang, Ruang Makan, Catering, and Kontak; when used from `/catering`, non-local sections return to the matching homepage anchor.
- Kept the Catering page and its WhatsApp inquiry form, restyled to the lighter editorial direction.
- Changed menu/order links to `https://haengbokki.pages.dev/`.
- Changed `/menu` and `/checkout` to redirect to the external ordering site.
- Changed `/kunjungi` to redirect to the Ruang Makan section on the homepage.
- Removed cart UI from the app shell and removed cart/checkout references from the shared header/footer.
- Applied the brief palette and Dynapuff headings; kept the existing H favicon.
- Removed a duplicate mobile “Lihat menu & harga” CTA so the menu section has one CTA.

## Items that still need official assets / confirmation before production
1. **Halal mark and certificate number:** the ZIP did not contain the official halal logo or certificate number. The homepage currently shows a clearly marked placeholder rather than inventing an official certification mark or number. Replace it with the official supplied asset and exact certificate number.
2. **Cakerolli webfont:** no licensed Cakerolli webfont file was included. Do not use the freely circulating trial/demo font for a commercial website. The stylesheet includes Cakerolli as the preferred body font but falls back until a valid webfont license/file is supplied. MyFonts lists a separate Webfont license for website embedding: https://www.myfonts.com/collections/cakerolli-font-jipatype?tab=licensing
3. **Logo and food image hosting:** the existing asset metadata points to the original Lovable project asset host. Keep that host available, or migrate the referenced assets into this repository / the production site's public storage before decommissioning the Lovable project.

## Validation
- TypeScript/TSX syntax transpilation check passed for all changed route, shared layout, and data files.
- Static source checks confirm the revised navigation targets and that the shared app shell no longer mounts cart UI.
- A full Vite production build and browser/device visual check remain pending: `npm install` timed out, the runtime has no installed Vite dependencies, and outbound DNS/network access is unavailable in this environment.
