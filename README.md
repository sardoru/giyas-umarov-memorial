# Academician Giyas Umarov Memorial

**Live: [giyas-umarov.com](https://giyas-umarov.com)**

A multilingual memorial website dedicated to **Academician Giyas Yakubovich Umarov (1921–1988)** — Central Asian nuclear physicist, founder of heliotechnology in Uzbekistan, creator of the Large Solar Furnace in Tashkent, and pioneer of aquifer thermal energy storage (ATES).

![OG Preview](og-image.png)

## About Giyas Umarov

Giyas Yakubovich Umarov was born in Tashkent on December 25, 1921. He became the first candidate of sciences in nuclear physics in all of Uzbekistan after defending his dissertation at Moscow State University in 1949 — where he famously debated Lev Landau over the mass of the neutrino. Offered a prestigious position in Moscow, he chose to return to Tashkent to build scientific infrastructure in his homeland.

In 1963, he pivoted from nuclear physics to solar energy, founding the Helio Department at the Physical-Technical Institute in Tashkent. He created the journal *Heliotechnika* (published internationally by Springer as *Applied Solar Energy*), represented the USSR at UNESCO's "The Sun at the Service of Humanity" conference in Paris (1973), and championed the construction of the **Large Solar Furnace** — a 1 MW concentrating solar facility completed in 1987, one of only two of its kind in the world.

His 1971 paper on storing solar energy in aquifers was cited by Lawrence Berkeley National Laboratory as the **starting point** for the entire field of Aquifer Thermal Energy Storage (ATES) — two years before any Western researchers published comparable work.

Over five decades, he supervised 54 doctoral dissertations, authored 4 monographs and 250+ scientific articles, held 31 patents, and was recognized by Prof. Daniel Alpert (USA) at Davos in 1990 as a scientist whose research was "50–60 years ahead of its time."

## Site Structure

```
giyas-umarov.com/
├── index.html                    # Main single-page memorial (13 languages via JS i18n) + Documentary section
├── film/index.html               # English documentary watch page ("The Sun at Work", 31:28, synced transcript)
├── ru/film/index.html            # Russian documentary watch page («Солнце на службе человечества», 33:50)
├── uz/film/index.html            # Uzbek documentary watch page («Quyosh inson xizmatida», 36:50)
├── articles/                     # English article pages
│   ├── nuclear-physics.html      #   Landau debate, beta-spectroscopy, plasma research
│   ├── neutrino.html             #   The 1949 JETP paper — β-decay of RaE, neutrino mass
│   ├── heliotechnology.html      #   Solar energy, Large Solar Furnace, Heliotechnika
│   ├── aquifer-thermal-storage.html  # ATES — the 1971 foundation
│   ├── stirling-engines.html     #   Solar Stirling engine research (1972–1978)
│   ├── agricultural-solar.html   #   PCSR seed treatment, solar drying, desalination
│   ├── scientific-legacy.html    #   Global influence, awards, institutional roles
│   └── publications.html         #   Complete bibliography & source documents
├── ru/articles/                  # Russian translations (8 pages)
├── uz/articles/                  # Uzbek translations (8 pages)
├── fr/articles/                  # French translations (8 pages)
├── es/articles/                  # Spanish translations (8 pages)
├── ko/articles/                  # Korean translations (8 pages)
├── ja/articles/                  # Japanese translations (8 pages)
├── zh/articles/                  # Mandarin Chinese translations (8 pages)
├── hi/articles/                  # Hindi translations (8 pages)
├── ar/articles/                  # Arabic translations (8 pages, RTL)
├── id/articles/                  # Indonesian translations (8 pages)
├── ms/articles/                  # Malay translations (8 pages)
├── de/articles/                  # German translations (8 pages)
├── css/articles.css              # Shared article stylesheet
├── js/articles.js                # Shared article JS (theme, mobile menu, scroll reveals)
├── assets/
│   ├── docs/                     # PDF source documents (12 PDFs)
│   └── img/
│       ├── archive/              # Primary DOE, NASA, FBIS, JSIR, and JETP document scans
│       ├── neutrino/             # Original 1949 JETP article scans
│       └── og-film-{en,ru,uz}.jpg # Documentary Open Graph & video poster cards
├── gallery/                      # Historical photographs
├── images/                       # Site images
├── CHANGELOG.md                  # Release & revision history
├── llms.txt                      # AI agent overview (llmstxt.org spec)
├── llms-full.txt                 # AI agent full content
├── .well-known/ai-context.json   # Machine-readable structured data
├── vercel.json                   # Vercel headers config
├── robots.txt                    # Search engine crawl directives + AI context pointers
├── sitemap.xml                   # XML sitemap with hreflang annotations
├── og-image.png                  # Open Graph social sharing image
└── favicon.svg                   # Site favicon (+ favicon-32x32.png, apple-touch-icon.png)
```

**108 pages total** — 1 homepage + 104 article pages (8 articles × 13 languages) + 3 interactive documentary watch pages (EN / RU / UZ)

## Documentary Film (EN · RU · UZ)

Directed & produced by **Sanjar & Sardor Umarov**, built exclusively from primary scientific records (JETP 1949, UFN 1981, NASA TT F-16,155, U.S. DOE LBL-8431, NASA CR-168088, FBIS 1985) and unretouched family-archive photographs. All three 1920×1080 / 24 fps editions use locked static panels (zero zoom/pan jitter), story-aligned music cues with crossfades, and ElevenLabs v4 (`Sterling`) narration. Hosted via GitHub Release [`documentary-2026-11-30`](https://github.com/sardoru/giyas-umarov-memorial/releases/tag/documentary-2026-11-30):

| Edition | Title | Runtime | Watch Page | Interactive Features |
|---|---|---|---|---|
| **English** | *The Sun at Work* | `31:28` | [`/film/`](https://giyas-umarov.com/film/) | 23 clickable chapters, word-by-word synced transcript, `?t=` share links |
| **Russian** | *«Солнце на службе человечества»* | `33:50` | [`/ru/film/`](https://giyas-umarov.com/ru/film/) | 23 clickable chapters, word-by-word synced transcript, `?t=` share links |
| **Uzbek** | *«Quyosh inson xizmatida»* | `36:50` | [`/uz/film/`](https://giyas-umarov.com/uz/film/) | 23 clickable chapters, word-by-word synced transcript, `?t=` share links |

See [CHANGELOG.md](CHANGELOG.md) for the full revision history.

## Features

- **13 languages** — English, Russian (Русский), Uzbek (O'zbek), French (Français), Spanish (Español), Korean (한국어), Japanese (日本語), Mandarin Chinese (中文), Hindi (हिन्दी), Arabic (العربية, RTL), Indonesian (Bahasa Indonesia), Malay (Bahasa Melayu), German (Deutsch)
- **8 in-depth articles** — Nuclear physics, the 1949 neutrino paper, heliotechnology, ATES, Stirling engines, solar agriculture, scientific legacy, publications
- **Dark/light mode** — Persisted via localStorage across all pages
- **Fully responsive** — Hamburger menu on mobile, compact language dropdown with country flags
- **Photo gallery** — 20 historical & memorial photographs (including Keldysh, Kapitsa, Paton, Kirillin, U.S. Senate delegation, and the 2021 Parkent bust monument)
- **Primary source scans** — Original 1949 JETP article with click-to-zoom lightbox
- **PDF source documents** — LBL workshop proceedings, NASA reports, U.S. military technical report ADA357675
- **Scroll animations** — IntersectionObserver-based reveal effects

## SEO

Every page includes professional SEO optimization:

- **Meta tags** — Unique title, description, and keywords per page per language
- **Structured data** — JSON-LD schemas (Person, WebSite, Article) with multilingual names
- **Open Graph** — Full `og:title`, `og:description`, `og:image`, `og:locale` per page
- **Twitter Cards** — `summary_large_image` with language-specific content
- **Hreflang** — Complete `hreflang` annotations (en/ru/uz/fr/es/ko/ja/zh/hi/ar/id/ms/de + x-default) on all pages
- **Canonical URLs** — Self-referencing canonical on every page
- **XML Sitemap** — All 105 URLs with cross-language hreflang references
- **AI agent files** — `llms.txt`, `llms-full.txt`, `.well-known/ai-context.json` for LLM discoverability
- **robots.txt** — Allows all crawlers with sitemap reference

### Target Keywords

| Language | Primary Keywords |
|----------|-----------------|
| English | Giyas Umarov, heliotechnology Uzbekistan, Large Solar Furnace Tashkent, Central Asian physicist, aquifer thermal energy storage, Applied Solar Energy journal |
| Russian | Гияс Умаров, гелиотехника Узбекистан, Большая солнечная печь Ташкент, академик Умаров, журнал Гелиотехника |
| Uzbek | Giyas Umarov, geliotexnika O'zbekiston, Katta quyosh pechi Toshkent, akademik Umarov |
| French | Oumarov héliotechnologie, Grand Four Solaire Tachkent, énergie solaire Ouzbékistan |
| Spanish | Umarov heliotecnología, Gran Horno Solar Taskent, energía solar Uzbekistán |
| Korean | 기야스 우마로프, 태양열기술 우즈베키스탄, 대형 태양로 타슈켄트, 중앙아시아 물리학자 |
| Japanese | ギヤス・ウマロフ, 太陽熱技術 ウズベキスタン, 大型太陽炉 タシケント, 中央アジア物理学者 |
| Chinese | 吉亚斯·乌马罗夫, 太阳能技术 乌兹别克斯坦, 大型太阳炉 塔什干, 中亚物理学家 |
| Hindi | गियास उमारोव, हेलियोटेक्नोलॉजी उज़्बेकिस्तान, बड़ी सौर भट्ठी ताशकंद, नाभिकीय भौतिक विज्ञानी |
| Arabic | غياث أوماروف, تكنولوجيا الطاقة الشمسية أوزبكستان, الفرن الشمسي الكبير طشقند, فيزيائي نووي |
| Indonesian | Giyas Umarov, helioteknologi Uzbekistan, Tungku Surya Besar Tashkent, fisikawan nuklir |
| Malay | Giyas Umarov, helioteknologi Uzbekistan, Relau Suria Besar Tashkent, ahli fizik nuklear |
| German | Giyas Umarow, Heliotechnologie Usbekistan, Großer Solarofen Taschkent, Kernphysiker |

## Key Achievements

| Achievement | Details |
|---|---|
| **First nuclear physicist from Uzbekistan** | Defended dissertation at Moscow State University (1949), debated Landau on neutrino mass |
| **JINR Dubna & Kurchatov plasma lab** | Organized Uzbek team at JINR Dubna (1957: A. Abdurazakov, T. Islamov, F. Mukhtasimov); established Tashkent plasma lab under I.V. Kurchatov (1958); patented 10 μs electrodynamic membrane valve (Author's Certificate № 128243, 1959) |
| **Founded heliotechnology in Uzbekistan** | Created the Helio Department (4 labs + design bureau), first Heliopolygon (expanded by students to Bukhara under Prof. B. Ochilov and Karshi under Prof. A. Vardiashvili), and initiated the world's first solar-installations factory in Karaul-Bazar (early 1970s) |
| **Large Solar Furnace** | 1 MW concentrating solar facility near Parkent, Tashkent — one of two of its kind in the world |
| **Heliotechnika journal** | Founded the premier Soviet solar energy journal (now Springer's *Applied Solar Energy*) |
| **ATES pioneer** | 1971 paper cited by Lawrence Berkeley Lab as the starting point for aquifer thermal storage |
| **Stirling engine research** | 8 papers (1972–1978) anticipating modern dish-Stirling solar systems |
| **54 dissertations supervised** | Trained generations of Central Asian scientists |
| **250+ publications, 31 patents** | Across nuclear physics, plasma physics, solar energy, agriculture, and thermal storage |
| **International & centenary recognition** | UNESCO Paris 1973, cited alongside 13 Nobel laureates (Zeldovich & Khlopov, 1981), praised at Davos 1990; 2021 centenary honored with Parkent conference, Giyas Umarov Road to the Large Solar Furnace, and Parkent bust monument |

## Career Timeline

| Period | Role |
|---|---|
| 1946 | Arrives in Leningrad; unexpected encounter with newly elected USSR Academy of Sciences President S. I. Vavilov opens the door to the Radium Institute (V. G. Khlopin's laboratory; graduate advisor Corr. Member B. S. Dzhelepov) |
| 1949 | First Uzbek candidate of sciences in nuclear physics; scientific discussion with Lev Landau; returns to Tashkent |
| Early 1950s | Teaches physics at SazPI / TashPI (now Tashkent State Technical University, TTU) |
| 1957 | Organizes Uzbek scientists at JINR Dubna (A. Abdurazakov, T. Islamov, F. Mukhtasimov); builds permanent-magnet beta-spectrograph |
| 1957–1967 | Following the 1954 launch of the first Soviet nuclear power plant, spends 1.5 years under I. V. Kurchatov researching controlled thermonuclear fusion; seeing fusion remains a distant prospect, returns to Tashkent and establishes the FTI high-temperature plasma lab (1958), patents 10 μs electrodynamic membrane valve (№ 128243, Aug 1, 1959), and publishes applied plasma work through 1967 |
| 1960s | Organizes first Heliopolygon at FTI Tashkent; students establish regional heliopolygons in Bukhara (Prof. B. Ochilov) and Karshi (Prof. A. Vardiashvili) |
| 1963 | Pivots to solar energy; founds Helio Department at FTI Tashkent |
| 1965 | Founds *Heliotechnika* journal |
| Early 1970s | Initiates world's first factory for manufacturing solar installations in Karaul-Bazar (Bukhara region) |
| 1971 | Publishes foundational ATES paper in *Geliotekhnika* |
| 1973 | Represents USSR at UNESCO "The Sun at the Service of Humanity" in Paris; publishes *Biruni, Copernicus, and Modern Science* (reissued in the US in 2001 as *At the Crossroads of Millennia*) |
| 1975 | Demonstrates solar furnace to V.A. Kirillin and the Military-Industrial Commission |
| 1976 | CPSU resolution to build the Large Solar Furnace |
| 1987 | Large Solar Furnace completed near Parkent, Tashkent |
| 1988 | Final work on plasma equilibrium in tokamak; dies in Tashkent (21.12.1988 per Parkent monument) |
| 2021 | 100th anniversary: May 21 conference at the Institute of the Sun (Parkent), road to the Large Solar Furnace named Giyas Umarov Road, bust monument erected, and Uzbek centenary edition of Anatoly Ershov's biography (*Қуёшга интилган Ғиёс Умаров*) published |

## Tech Stack

- Pure HTML/CSS/JavaScript — no framework, no build step
- Homepage i18n via inline JS translation dictionary (`data-i18n` attributes)
- Article pages as separate HTML files per language
- CSS custom properties for theming (dark/light mode via `data-theme`)
- Google Fonts: Playfair Display (headings) + Lato (body)
- Hosted on [Vercel](https://vercel.com) with auto-deploy from GitHub
- Vercel Analytics + Speed Insights

## Family

Giyas Umarov is the grandfather of the site's creators. His scientific legacy connects with the broader family heritage of service to Uzbekistan.

**Related family memorials:**
- [Aminjan Niyazov](https://www.amin-niyazov.com) — First Secretary of CP Uzbekistan (1903–1973)
- [Gulom Bobojonov](https://www.gulam-babodjanov.com) — Rector, Scientist of Silk (1907–1955)

## Deploy

```bash
npx vercel --prod
```

Or push to `main` — Vercel auto-deploys.

## License

© 2025 Umarov Family. All rights reserved.
