# Project brand assets

Unpublished review prepared 2026-11-28. Nolan approved the PitLogic original-copper identity and integration on 2026-11-29. Nolan subsequently approved publication of the reviewed website preview. App integration remains separate.

Repository exports are copied without alteration. PitLogic is the approved emblem-only crop described below. Assets render with object-fit: contain, without CSS cropping or recoloring. The site’s own sawblade identity remains unchanged.

| Site asset | Source repository | File | Source revision |
| --- | --- | --- | --- |
| pmb | PMB-Brand-Lab (approved raster emblem crop) | `exports/pmb-emblem-crop-128.png` (direct 128 × 128 Lanczos resize of 768 × 768 crop) | See source hash below |
| acr | ACR-Brand-Lab (approved raster emblem crop) | `exports/acr-emblem-crop-128.png` (direct 128 × 128 Lanczos resize of 960 × 960 square crop) | See source hash below |
| harness | Harness-Engineering-Brand-Lab (approved master) | `exports/he-interlock-128.png` (direct 128 × 128 Lanczos resize) | See source hash below |
| magoo | MAGOO | `assets/branding/icon-128.png` | `b86fb8c95edeaa9e15e2478884ba75bd0735eff2` |
| project-x-ray | project-x-ray | `assets/branding/icon-128.png` | `7a562b3f7597e8754f47cc155c0e43503ef8b6a9` |
| sidequest | side-quest-atlas | `side_quest_atlas/web/icons/Icon-192.png` | `3c3b097468c3744f8fd6b7a064006c7daa032af1` |
| tipsy | tipsy-bunghole | `public/icon-192.png` | `83f6667c26f1ac8a99ee1e342980e91d3309b75e` |
| pitlogic | Approved ChatGPT copper master | emblem-only PNG export | See source hash below |
| frame-of-reference | frame-of-reference | `assets/images/logo.png` (direct 128 × 128 Lanczos resize) | `18d903349a78489a090d7fc9f8067d16b8886943` |
| context-integrity-lab | ACIL-Brand-Lab (approved master) | `exports/acil-logo-128.png` (direct 128 × 128 Lanczos resize) | See source hash below |

SQA comes from `claude/branding-wordmark-c`, whose branding README records owner sign-off for C — Signature on 2026-11-25. Its main branch still contains the Flutter placeholder icon.

MAGOO uses its approved Balanced raster crop, HE uses a direct 128 × 128 Lanczos resize of its approved Brand Lab Interlock master, and PMB and ACR use direct 128 × 128 Lanczos exports from their approved Brand Lab raster emblem-only crops rather than simplified SVG interpretations. X-Ray uses the small-size icon tile recommended by its brand guide. Tipsy uses its committed app icon, not the event artwork.

## Scope and remaining limits

- Frame of Reference (repo `unyieldingclaw-dev/frame-of-reference`, formerly `Bowling-Tracker` / PinPlot): primary artwork approved on 2026-12-01 (`public/project-icons/frame-of-reference.png`, direct 128 × 128 Lanczos resize of `assets/images/logo.png`). Keeps the existing `/work/bowling-tracker/` route, card background illustration, and portfolio sawblade favicon; application launcher icons and dedicated favicons remain a separate pass.
- Project X-Ray: discovery/design and a fictional-data UX prototype; no working scanner claim.
- MAGOO: placeholder / branding only; no working app or integrations claim.
- ACIL: public synthetic text-only pilot, with provisional observations; primary hexagonal logo approved on 2026-12-02 (`public/project-icons/context-integrity-lab.png`, direct 128 × 128 Lanczos resize of the untouched Brand Lab master). Preserves the research wording, status, tags, card background illustration, destination link to the research repository, and portfolio sawblade favicon instead of presenting it as a shipped application.
- PMB is now a private repository; the preview corrects its access badge and removes its repository CTA. Existing source-linked evidence was not republished or expanded.

## Review scope

Home and Work project cards, project-page hero icons, HE hero icon, X-Ray/MAGOO overview pages, and the new-project/research section on Work. Intentional tilts, background art, the site header brand, and interactive effects are retained. Build and whitespace checks passed; browser and accessibility checks remain required before deployment.

## Approved PitLogic integration

The selected primary identity is the original layered copper artwork, not the flattened SVG redraw. Nolan approved an underline-free lockup and a separate favicon adaptation after reviewing Antigravity’s final candidates.

The website uses only the emblem, without text or underline. `public/project-icons/pitlogic.png` is a 256 × 256 PNG, exported with Lanczos downsampling from crop `(208, 48, 1040, 880)` of the untouched 1254 × 1254 copper master. The full flame and original dark background remain; no artwork was regenerated or recolored.

Master SHA-256: `96f144a00c1a24097c50f20e701b51466a540ec88076ac47eb7a068a96fbdb48`.

The underline-free full lockup and favicon SVG currently live in the laptop brand lab; their exact production files have not been transferred here. They are not reconstructed from screenshots or substituted with a new redraw. The website favicon remains the site’s own sawblade identity. App integration is a separate stage.

## MAGOO round-lens identity and research artwork — 2026-11-30

Nolan selected the gear-and-round-glasses master, retaining the original lower layered shape. Gemini prepared Balanced crops in `C:\Users\Mizzo\Claude\MAGOO-Brand-Lab`; Nolan supplied the 128px Balanced export directly for this website. `public/project-icons/magoo.png` is that exact file (SHA-256 `a019217b80df7ae09ea41dfe4788b99c46c2edcecbb79ecf1d056b66d6959eaf`). The portfolio retains its own sawblade favicon.

The X-Ray, MAGOO, and Context Integrity Lab SVG backgrounds are decorative conceptual illustrations, not application screenshots, measurements, or evidence of shipped functionality. They use the featured-card navy treatment while preserving existing stage badges, copy, links, and interactions. X-Ray and MAGOO case-study heroes use their respective card artwork. The lab's fallback initials are suppressed when artwork is present; no new lab logo is implied.

## Approved Frame of Reference identity — 2026-12-01

Nolan approved the existing original `assets/images/logo.png` in `unyieldingclaw-dev/frame-of-reference` (revision `18d903349a78489a090d7fc9f8067d16b8886943`, `1254 × 1254` RGB) as Frame of Reference's primary artwork, including its use in the website's 64px `.project-app-icon` tile and 80px case-study header icon.

`public/project-icons/frame-of-reference.png` is a `128 × 128` PNG derived through direct Lanczos resizing only—no cropping, recoloring, redraw, or simplification. The original `assets/images/logo.png` remains unchanged.

- Source SHA-256: `0e5ae6e9d9d39e569d283e608d8867bcfd8801c9d9aab1cb9a78b3973ff4c506`
- Website export SHA-256: `c505ef6be211469cfaefeb78fa33d7a1a956b8dcbe3e33fe511f08e0e9a6c9b6`

The existing `/work/bowling-tracker/` route, bowling background illustration, copy, layout, and portfolio sawblade favicon remain unchanged. Application launcher icons and dedicated favicons are deferred to a separate pass.

## Approved Agent Context Integrity Lab identity — 2026-12-02

Nolan approved the selected hexagonal logo (`C:\Users\Mizzo\Claude\ACIL-Brand-Lab\Amber-linked plates in a blue hexagon.png`, `1254 × 1254` RGB) and its reviewed website-card appearance on 2026-12-02.

`public/project-icons/context-integrity-lab.png` is the exact `128 × 128` PNG export (`C:\Users\Mizzo\Claude\ACIL-Brand-Lab\exports\acil-logo-128.png`) derived through direct Lanczos resizing only—no redraw, cropping, recoloring, flattening, or additional icon variants. The original master remains unchanged, and the ACIL research repository remains untouched.

- Master SHA-256 (`Amber-linked plates in a blue hexagon.png`): `95ff67cc44f6b3ade9b89cfd266cbcf7a951c926da1bc5754bb1cc7286bc1386`
- Website export SHA-256 (`exports/acil-logo-128.png` / `public/project-icons/context-integrity-lab.png`): `82e73da40593485d90e86db52122c230a68c5c8af96376403ce6b17b25a9ecfb`

Wired through `src/data/project-icons.ts` for `visual="contextlab"`. The existing research wording, `Research pilot` status, tags, `context-integrity-lab.svg` background illustration, destination link, layout, and portfolio sawblade favicon remain unchanged.

## Approved Harness Engineering Interlock identity — 2026-12-03

Nolan approved the standalone blue-and-silver Interlock logo (`C:\Users\Mizzo\Claude\Harness-Engineering-Brand-Lab\D Interlock Emblem.png`, `1254 × 1254` RGB) and its reviewed website-card appearance for Harness Engineering on 2026-12-03.

`public/project-icons/harness.png` is an exact byte-for-byte copy of `C:\Users\Mizzo\Claude\Harness-Engineering-Brand-Lab\exports\he-interlock-128.png`, derived via direct `128 × 128` Lanczos resizing only—no cropping, redrawing, recoloring, or simplification. The original master remains unchanged, MAGOO's approved identity remains unchanged, and the `harness-engineering` repository remains untouched for this step. Compared side-by-side at 128px, 64px, and 32px (and in website card context), the reviewed Harness Engineering and MAGOO icons are clearly distinguishable at the reviewed sizes.

- Master SHA-256 (`D Interlock Emblem.png`): `bde3b8d499658c1f93b79882edb55c1e5e0266c52fc6098b1e6a142f38efa4b7`
- Website export SHA-256 (`exports/he-interlock-128.png` / `public/project-icons/harness.png`): `d02e48fc69f6f4c00d2e8403d0cb4bfe4b10b6fb30197750bd6ce7c92d694178`

Keeps the existing `src/data/project-icons.ts` mapping (`harness: '/project-icons/harness.png'`) and filename. All website copy, status, tags, background illustrations (`harness-engineering.svg`), links, layout, effects, and the portfolio sawblade favicon remain unchanged.

## Approved PMB and ACR raster emblem-only identities — 2026-12-05

Nolan approved the reviewed raster emblem-only crops derived from the recovered original PMB and ACR raster concepts for the portfolio's `pmb` and `acr` icons on 2026-12-05. Both originals were recovered unchanged from `C:\Users\Mizzo\Downloads\PMB-ACR-approved-branding-assets.zip` (archive SHA-256 `7B663CCB574EB0E3B5E49886D4209438618DF23790CC70B789570034E07448D2`). Both `personal-memory-bank` and `ai-code-review-agent` repositories remain untouched for this step (website integration only; repository branding updates will follow separately).

### Personal Memory Bank (`public/project-icons/pmb.png`)

`public/project-icons/pmb.png` is an exact byte-for-byte copy of `C:\Users\Mizzo\Claude\PMB-Brand-Lab\exports\pmb-emblem-crop-128.png`, derived via direct `128 × 128` Lanczos downsampling from the emblem-only square crop `(242, 92, 1010, 860)` (`768 × 768` RGB, zero padding, zero wordmark pixels) of the untouched `1254 × 1254` RGB original. No redrawing, recoloring, or simplification was performed.

- Archive member: `PMB-ACR-branding-kit/pmb/approved-concept-original.png`
- Untouched original SHA-256 (`PMB-Brand-Lab\originals\approved-concept-original.png`): `C7DC5CE0A47B91C2DBDBCDDAEB7FA38F0F11A932CEC13EF3C4DCFD9494383377`
- Emblem-only square crop SHA-256 (`exports/pmb-emblem-crop-768.png`, `768 × 768`): `6FEB5B8D5550E0BA6AA28C1B6C3CD4DDE591BEA0C8CABA8D1CB61B33AAA57408`
- Website export SHA-256 (`exports/pmb-emblem-crop-128.png` / `public/project-icons/pmb.png`, `128 × 128`): `2B91AABCDEEF2342279284D2808F5CE0C45014C4ED8E80B7F811FF8F18D6A788`

### AI Code Review Agent (`public/project-icons/acr.png`)

`public/project-icons/acr.png` is an exact byte-for-byte copy of `C:\Users\Mizzo\Claude\ACR-Brand-Lab\exports\acr-emblem-crop-128.png`, derived via direct `128 × 128` Lanczos downsampling from the `960 × 960` RGB emblem-only square master: untouched emblem crop `(146, 0, 1106, 836)` (`960 × 836`, stopping 8px above the `y = 844` wordmark so the wider `905 × 696` emblem stays uncropped) centered vertically (`+24px` y-offset) on a `960 × 960` canvas filled with the exact sampled background `#010820` (`RGB(1, 8, 32)`). No redrawing, recoloring, cropping of emblem pixels, or simplification was performed.

- Archive member: `PMB-ACR-branding-kit/acr/approved-concept-original.png`
- Untouched original SHA-256 (`ACR-Brand-Lab\originals\approved-concept-original.png`): `5DDF7D482A4458BF331FD9341A8EB9067CF1BDB23536DEDDBA03FA315CA3B403`
- Emblem-only square crop SHA-256 (`exports/acr-emblem-crop-960.png`, `960 × 960`): `909E564ECD398DDE500CCD22CCE8481CDC0B3CB64A027A6B43FC97DFEB875FF8`
- Website export SHA-256 (`exports/acr-emblem-crop-128.png` / `public/project-icons/acr.png`, `128 × 128`): `090CB48DEAB73DCA04DBA27D50B66EDA5133C2E8311CA4315631552A1B08F634`

Both keep their existing `src/data/project-icons.ts` mappings (`pmb: '/project-icons/pmb.png'`, `acr: '/project-icons/acr.png'`) and filenames. All website copy, status, tags, background illustrations, links, layout, effects, other project icons, and the portfolio sawblade favicon remain unchanged.
