# Changelog — Academician Giyas Umarov Memorial (`giyas-umarov.com`)

All notable updates to the multilingual memorial site and its three-language documentary film editions.

## [2026-12-18] — Three Archival Photo Insertions Across EN/RU/UZ Editions (`documentary-2026-12-17`)

### Documentary Film (EN · RU · UZ)
- Added three verified archival photographs with exact on-screen captions in chronological caption-date order across all three language editions (preserving existing plates, original language narration, story-aligned music cues, and exact frame counts/runtimes: `31:28` EN, `33:50` RU, `36:50` UZ):
  - **Mid-1960s (`s08`):** `Американский ученый с супругой в гостях у Умаровых (середина 1960х)`
  - **Late-1960s (`s08`):** `Высокоточный параболоидный концентратор (конец 1960х, Гелиополигон)`
  - **Early-1970s (`s09`):** `Умаров за работой в своем кабинете (начало 1970х)`
- Preserved locked static 1920×1080 / 24 fps CFR panel framing (`native_photo_scale <= 1.0`, zero upscaling/cropping) and omitted unverified location/provenance labels.

### Website (`giyas-umarov.com`)
- Updated `film/index.html`, `ru/film/index.html`, and `uz/film/index.html` (`<source>`, `og:video`, JSON-LD `contentUrl` and `uploadDate`) to point to GitHub Release [`documentary-2026-12-17`](https://github.com/sardoru/giyas-umarov-memorial/releases/tag/documentary-2026-12-17) hosting all three revised 1080p MP4 editions.

---

## [2026-11-30] — Archival Documentary Revision, Russian Retitle & Live Watch Pages (`documentary-2026-11-30`)

### Documentary Film (EN · RU · UZ)
- **Russian title rebrand:** Retitled the Russian documentary edition from *«Солнце на службе людям»* to **«Солнце на службе человечества»** across opening cover, cover thumbnails, all 8 chapter dividers, all 115 graphic plate footers, metadata, OG poster, and website pages.
- **25 new & upgraded archival photographs (zero duplicates across all 94 plates / 23 segments):**
  - Early-1950s teaching portrait at SazPI / TashPI / **TTU** (Tashkent State Technical University).
  - Historic USSR Academy of Sciences building in Leningrad (site of the 1946 encounter with newly elected President S. I. Vavilov) and late-1940s portrait with graduate advisor Corr. Member **B. S. Dzhelepov** at the Radium Institute.
  - Monolithic paraboloidal mirror fabrication & optical quality inspection photographs; color 1.5 m & 5 m faceted concentrators photograph.
  - Full 1965 M. V. Keldysh heliopolygon visit sequence (2000px archival scans; un-mirrored concentrator inspection photo matching the original album print with handwritten caption *«Будь у Архимеда такие зеркала...»*; Stirling engine demonstration to M. V. Keldysh with Academician **V. A. Baum** in the background).
  - Division of Physical-Mathematical & Technical Sciences (Academy of Sciences of Uzbekistan) group portrait; Sadykov–Umarov–Zakhidov–Tursunov solar project planning photo; FTI "Helio" department & Heliodrom archive photos.
  - Upgraded 1605×1520 color wide-angle shot of the 1975 delegation visit plus 4 high-resolution B&W photographs of Umarov introducing U.S. specialists to working heliotechnical installations (1975).
  - Practical solar prototypes: 3-story solar house model with greenhouse and thermal accumulator (also correcting the Kirillin-visit model caption), solar cottage model, 1969 first solar home, IKSS-1M Uzbek–Moldavian pulsed solar seed irradiator, 7-mirror seed irradiator, solar refrigerator test, solar kitchen in action, 1970 solar fruit dryer, and 5 kW autonomous Stirling solar power plant.
  - Eliminated repeat appearances of `legacy_visual_1.jpg` and all other repeated archival plates.
- **New final closing portrait card (`end_final_portrait.png`):** Closes all three editions (9-second hold over the 8-second music fade-out) with the warm family home portrait (`"у нас дома"`) captioned `Giyas Yakub Umarov` (EN), `Гияс Якубович Умаров` (RU), and `Gʻiyos Yoqub oʻgʻli Umarov` (UZ modern Latin).
- **Narration & editorial card revisions (re-voiced in `Sterling` / ElevenLabs v4):**
  - `s03`: Identified S. I. Vavilov as newly elected President of the USSR Academy of Sciences and added graduate advisor Corr. Member B. S. Dzhelepov.
  - `n1949_landau`: Updated wording from *debate/спор* to **discussion / «Дискуссия со Львом Ландау» / ilmiy munozara**.
  - `n1958_plasma`: Added 1954 first Soviet NPP context, controlled thermonuclear fusion pursuit, realization that practical fusion remained a distant prospect, and Umarov's return to Tashkent after 1.5 years under I. V. Kurchatov.
  - `s10`: Corrected solar model description to the three-story solar house with greenhouse and thermal storage.
  - `n1981_neutrino`: Added full *УФН* (1981, vol. 135, pp. 45–77) citation with Ref. № 57 alongside Pauli, Fermi, Landau, Weinberg, Feynman, and a dedicated plate + narration covering the **Five Nobel Prizes in Physics for Neutrino Research** (1988 Lederman/Schwartz/Steinberger, 1995 Reines, 2002 Davis/Koshiba, 2015 Kajita/McDonald, 2026 Halzen).
- **Document scan crop fix:** Recropped the U.S. DOE LBL-8431 p. 49 *Introduction* (`expansion_ates_diagram.png`) and p. 130 bibliography (`plate_lbl_ates_modes.png`) across all three languages so `Rabbimov`, `Umarov`, and `Zakhidov` are completely uncropped and identically highlighted.
- **Technical QA:** Locked static 1920×1080 / 24 fps CFR panels verified jitter-free across sampled holds; 12 story-aligned music cues re-timed to the new segment durations (`31:28` EN, `33:50` RU, `36:50` UZ) at `-16.53 LUFS` (`final.mp4`) / `-16.03 LUFS` (`master.mp4`).

### Website (`giyas-umarov.com`)
- Published GitHub Release [`documentary-2026-11-30`](https://github.com/sardoru/giyas-umarov-memorial/releases/tag/documentary-2026-11-30) hosting all three updated 1080p MP4 editions.
- Updated `film/index.html`, `ru/film/index.html`, `uz/film/index.html`, `index.html`, and `assets/img/og-film-{en,ru,uz}.jpg?v=3` with new durations, Russian title **«Солнце на службе человечества»**, 23-chapter JSON-LD & jump buttons, and re-synced word-by-word transcripts (preserving exact shifted acoustic timings for unchanged segments).

---

## [2026-11-29] — Dedicated Watch Pages, Acoustic Sync & Primary Document Scans (`documentary-2026-11-29`)
- Removed all AI-generated illustrations across all 13 languages and replaced them with primary U.S. DOE (LBL-8431), NASA (TT F-16,155, CR-168088), FBIS (ADA357675), JSIR, and 1949 JETP document scans.
- Launched dedicated watch pages (`/film/`, `/ru/film/`, `/uz/film/`) with acoustic word-by-word transcript highlighting, live transcript search, clickable chapters, and `?t=` share links.
- Added localized *Watch the Documentary* CTA below the hero Biography actions on `index.html`.
- Upgraded site Open Graph preview card (`og-image.png`) and bespoke heliostat favicon set (`favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`).
- Added 2021 Parkent centenary conference, Giyas Umarov Road, Parkent bust monument photo (`gallery/parkent-bust-2021.jpg`), 1957 Dubna team, 1958–1967 Kurchatov plasma lab & patent № 128243, regional heliopolygons (Bukhara, Karshi), Karaul-Bazar factory, and falak suzani heritage across 13 languages.

---

## [2026-04-05] — Archival Footage Caption Update
- Updated video caption for 1970 archival footage of state trials of solar desalination units on `index.html`.

---

## [2026-03-07] — Initial Multilingual Memorial Launch
- Launched `giyas-umarov.com` with 13-language homepage i18n, 104 localized article pages (8 articles × 13 languages), matched historical photo gallery, 1949 JETP scan lightbox, 12 downloadable PDF primary sources, SEO hreflang/JSON-LD, and AI agent manifests (`llms.txt`, `llms-full.txt`, `.well-known/ai-context.json`).
