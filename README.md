# AeroPrep

AeroPrep is an independent aircraft maintenance study site. The first visit opens the dashboard for EASA B1.1. Use the licence selector in the aircraft banner to change tracks. The hero counts apply to the active track. Use the profile button to set a daily goal or create an account.

## Running the full app

Use Node.js 22.13 or later with the built-in SQLite module. There are no runtime packages to install.

```sh
npm start
```

Open [AeroPrep on this computer](http://127.0.0.1:6688/). The server listens on the loopback interface. Use the same hostname and port for every visit so guest progress remains accessible. Set `PORT`, `HOST` and `AEROPREP_DB` to customise the server. The database defaults to `~/.aeroprep/study.sqlite` outside the public project folder.

- Guests keep progress, notes, bookmarks, flashcards, active exams and logbook entries in this browser. Signing up can copy this work to a new account.
- The optional account server syncs study progress. Sign in on a connected device before studying offline. A fresh offline launch opens the guest workspace until the account can be verified. The profile offers conflict resolution if a newer server revision exists.
- Essay responses stay in browser storage, scoped by account. Study accounts use usernames and passwords, without email or password recovery. Save the password securely. Avoid confidential aircraft or personal data on a shared device.
- The forum supports questions, replies, module filters and search. Posts are visible on this server. The optional leaderboard uses client-scored study sessions and is intended for informal comparison.
- The lesson reader, study notes, flashcards and exam practice work without a connection after the service worker finishes caching the site on localhost or HTTPS. External handbooks require internet access. Narration requires a browser voice. Optional [on-device quiz translation](https://developer.chrome.com/docs/ai/translator-api) depends on browser support and language packs. Check technical wording against the original English.
- Use a module’s **Question PDF** to print the authored question set with answers. **Print / PDF** prints the displayed study material. Choose Save as PDF in the system print dialog to retain a copy.
- **Video lessons** shows the current licence track. Filter by module or search titles, channels, topics and chapters. Save a lesson to Bookmarks, check the answer to the study question and try a quiz on the same syllabus topic. Use **Mark as watched** to record completion.
- Thumbnails come from YouTube. Opening a video lesson loads the privacy-enhanced YouTube player. The external link follows the selected chapter. Video playback requires a connection. Study prompts, explanations, notes and quizzes remain available offline once cached.

## What the study bank contains

| Material | Coverage |
| --- | --- |
| Licence tracks | A1–A4, B1.1–B1.4, B1.E, B2, B2L and B3 |
| Course | 18 modules, 111 guided lessons, 53 glossary entries and 569 short notes with flashcards |
| Video library | 56 linked YouTube videos from 31 channels, 56 original study questions with answers and 170 chapter links across 29 videos |
| Authored practice | 846 multiple-choice questions and explanations, including the original course papers |
| Concept matching | 1,138 prompts derived from the 569 notes in two directions |
| Calculations | 22,282 variations across 44 numerical problem patterns |
| Timed practice | 150 track and paper selections, including the B2L common section and five rating papers |
| Supplemental material | Eight timed essay prompts, eight short aircraft identification guides, four maintenance refreshers and a separate UK CAA knowledge check |

A short mixed session rotates modules, draws at most one instance of each calculation pattern on the first pass and favours authored questions before recall variants. Longer exams may test the same concept more than once. Paper counts are combinations of track, module and rating. Categories frequently share questions.

The assessment tools are for practice. There has been no independent instructor review of the complete bank. The syllabus and examination rules determine actual requirements. The site models paper lengths and timing, with selected topic coverage and independent question weighting. B2L learners should choose the applicable system ratings. Confirm the B1.E Module 17 paper with the examining organisation. Essays use a self-assessment checklist. The aircraft guides, maintenance refreshers and personal logbook do not confer certification, approved training credit or formal evidence of experience. Always use the applicable approved data for real maintenance work.

## Sources

The licence map and exam settings draw on [EASA Appendix I](https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-573), [EASA Appendix II](https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-608), [Regulation (EU) No 1321/2014](https://eur-lex.europa.eu/eli/reg/2014/1321/2026-08-07/eng) and the [electric propulsion amendment](https://eur-lex.europa.eu/eli/reg_impl/2025/111/oj/eng). The UK supplement links to [UK CAA guidance](https://www.caa.co.uk/commercial-industry/aircraft/airworthiness/engineer-licences/uk-part-66/part-66-general-guidance/).

The handbook index links to the 2023 General, Airframe and Powerplant volumes of the [FAA maintenance handbooks](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation). The aircraft guides cite Airbus and Boeing. Further reading is linked inside each lesson. The public [Part66Online site](https://www.part66online.com/) informed the feature list. No subscription content or question bank was imported from it.

## Maintaining video lessons

The optional author workflow uses [Omega Core](https://github.com/future-agi/omega) and local adaptations of TubeLab’s [script breakdown](https://github.com/TubeLabHQ/youtube-research-skills/tree/main/skills/script-breakdown) and [niche watchlist](https://github.com/TubeLabHQ/youtube-research-skills/tree/main/skills/niche-watchlist). The adaptations and licence are in `.agents/skills/`. They use public metadata and editorial review. No model provider, paid analytics account or scheduled job is configured.

Use Node.js 22.18 or later to refresh the collection. Edit the review packs in `scripts/video-research/` and preserve the public video ID for saved lessons.

```sh
npm ci --ignore-scripts
npm run videos:refresh
npm run build
npm test
```

Omega validates topics and required fields, checks public YouTube watch pages and compares the results with the previous watchlist. Changes appear in dated reports under `scripts/video-research/watchlist/`. If the page format changes, an embed becomes unavailable or identity checks fail, review the flagged videos. The last successful catalogue stays in place. The workflow reads public pages and writes files only after its read-only steps finish, so it needs no durable tool journal.

Only `data/videos.js` ships with the course. Videos and transcripts stay with their publishers. Before release, check chapter links, study questions and regulatory references. Availability can vary by region and change after a successful check.

## Development and deployment

```sh
npm run build
npm test
```

The build refreshes integrity hashes for every offline asset. Open [the latest local course](http://127.0.0.1:6688/latest.html) to activate an updated release while older tabs are open. Existing tabs keep their current page until reloaded. The tests check links to local assets, course structure, video topics, unique question prompts and options, exam sizes, account isolation, API permissions, sync and forum behaviour. Run the additional browser suite with Python Playwright and Chromium installed.

```sh
python3 scripts/smoke.py
```

Set `CHROME_CHANNEL=chrome` to run the headless suite against a local Chrome installation. The test uses a disposable database and an ephemeral port.

New question sets use `data/core-notes.js` and `data/aircraft-notes.js`. Each tuple contains a topic number, term, recall clue, explanation, question, correct choice and two distractors. Preserve topic and term identifiers and published lesson order for saved work. Calculations in `data/calculations.js` use stable pattern names and deterministic inputs.

The included workflow validates the app and publishes a static guest-only site on pushes to main. GitHub Pages cannot run the SQLite server. A shared installation needs a persistent Node host, database backups and an HTTPS reverse proxy. Set `AEROPREP_ORIGIN` to the public origin without a trailing slash and preserve the Host header. Review authentication recovery, moderation, rate limits, privacy and retention requirements before a public launch. No payment processor or paid access control is configured.

## Assets

The bundled fonts and icons retain their [licence files](assets). The original technical illustrations, hangar and wing were retained. The dashboard uses [assets/cruise.webp](assets/cruise.webp) generated with the built-in ImageGen tool and encoded as WebP.

<details>
<summary>Aircraft banner generation prompt</summary>

Generate an ultra-wide panoramic 3:1 aviation photograph for an aircraft engineering study website banner. A single modern unbranded twin engine commercial widebody airliner in flight, with a gleaming white fuselage, cobalt blue engine nacelles and a navy blue tail with a subtle sky-blue swoosh. Viewed at wing level from ahead in a dynamic three-quarter angle, airliner nose pointing towards the LEFT and slightly towards us. Landing gear fully retracted, two anatomically perfect large round turbofans visible, wings gently flexing up. Air-to-air photo above a soft bed of fluffy clouds in daylight at altitude, gorgeous soft light, gradient pale powder blue to clear azure sky, crisp white cumulus clouds near the lower edge. Beautiful realistic aircraft detail, subtly sunlit metallic surfaces, premium airline campaign quality. CRITICAL framing: put the ENTIRE plane in the RIGHT 60% of the image, horizontally centered at x=70% y=50%, fully visible. The left 40% must be entirely empty very pale ice-blue sky as negative space for later text. Everything important within the middle 60% of the height for extra wide crop. No lettering, logos, words, text, charts, decorations, borders or overlays. Photography only.

</details>
