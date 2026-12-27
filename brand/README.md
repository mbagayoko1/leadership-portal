# Kuma Institute brand kit

Open [brand-guide.html](brand-guide.html) in a browser: name, logo, colour, type, graphic language, voice and examples.

**Brand kit:** [kit/index.html](kit/index.html) shows ready-made samples: A4 letterhead (PDF), business card, email signature, website homepage (desktop and phone), LinkedIn banner and post, Instagram posts and story, YouTube thumbnail, slides and a roll-up banner. The templates are HTML in `kit/templates/`; `npm run brand:kit` exports them to `kit/out/`.

**Download everything:** [kuma-brand-kit.zip](https://github.com/mbagayoko1/leadership-portal/raw/main/brand/kuma-brand-kit.zip) holds this whole folder: logos (SVG and PNG), the brand guide, the kit gallery, every sample and the templates. Unzip it and open `kit/index.html` or `brand-guide.html`. Rebuild it with `npm run brand:zip` after changing any brand file.

- Motto (in the logo, under "Institute"): *Where leaders find their voice* / *Là où les leaders trouvent leur voix*
- Logos with the motto: `kuma-logo.svg` (primary), `kuma-logo-dark.svg`, `kuma-logo-stacked.svg` (the motto stays in English in every logo; the French line is for running text only)
- Compact logos without the motto, for widths under 200 px: `kuma-logo-compact.svg`, `kuma-logo-compact-dark.svg`
- Mark: `kuma-mark.svg`, `kuma-mark-dark.svg`, `kuma-mark-mono-ink.svg`, `kuma-mark-mono-white.svg`
- App icon and avatar: `kuma-app-icon.svg`
- PNG exports in `png/`, made by `npm run brand:png` (Chrome needed)

In the portal: the name, motto and programme name are in `src/brand.js`, the mark is `src/KumaMark.jsx`, the favicon is `public/favicon.svg`, and the certificate issuer is `CERT.issuer` in `src/catalogue/config.js`.

Colours: indigo ink `#1C2541`, hibiscus `#B4235A`, millet gold `#BC8A26` (text: `#8A6418`), baobab green `#25624A`, indigo blue `#34508A`, slate `#434860`, morning haze `#F4F5F9`. Fonts: Newsreader (headings), Public Sans (text).
