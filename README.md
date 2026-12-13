# AeroPrep

[Start reading](https://areg06.github.io/aeroprep-part66/) · [Explore the learning path](https://areg06.github.io/aeroprep-part66/#overview) · [Open this week’s workshop](https://areg06.github.io/aeroprep-part66/#workshop)

AeroPrep is an independent course in aircraft maintenance for EASA Part-66 B1 learners. The reader opens directly to a lesson and remembers the last lesson visited on each track. A new learner starts with B1.1 turbine aeroplanes. The track selector also supports piston aeroplanes, turbine and piston helicopters, and eligible electric aeroplanes.

## Learning

The complete library contains 102 source-linked lessons across 16 modules. Each track shows its applicable modules. Lessons explain a principle, work through an example in three steps, and connect it to further reading. Nine interactive diagrams illustrate relationships such as area conversion, turning moments, electrical current and engine energy flow. The glossary defines 53 concepts with examples and links back to the relevant lessons.

Use **Mark read & continue** to move through the course. **Learning path** groups the chapters into engineering foundations, maintenance principles and aircraft systems. Personal notes, bookmarks, reading progress and the theme preference are saved in the current browser. The theme control is in the top bar.

**Weekly workshop** presents a solved engineering example every Monday at 00:00 UTC. Eight authored topics rotate with calculated values. Previous weeks remain accessible through dated links. The cases are deterministic, so a past result can be reproduced offline.

## Source material

The module map uses the August 2026 consolidated continuing airworthiness regulation. The chapters teach selected syllabus topics. Official licence requirements, knowledge levels and privileges are set out in Part-66. [Consolidated Regulation (EU) No 1321/2014](https://eur-lex.europa.eu/eli/reg/2014/1321/2026-08-07/eng)

Technical lessons draw on FAA maintenance handbooks, NASA educational material and additional subject-specific sources cited in each lesson. The worked-example format follows educational guidance on instruction and learning. [FAA aviation handbooks](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation) · [IES practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1)

## Running locally

The site uses static HTML, CSS and JavaScript. Serve the repository root and visit localhost on port 8000.

```sh
python3 -m http.server 8000
```

After the browser finishes saving the course on HTTPS or localhost, its bundled lessons, diagrams, examples and images work offline. External reading links require a connection.

## Publishing content

Add chapters to the appropriate module in the teaching data files, preserving the order of published lessons so existing links and reading progress stay valid. Each addition includes its title, syllabus topic, source-linked explanation, worked example and takeaway.

Validate the curriculum and regenerate the offline asset list before publishing a revision.

```sh
node scripts/check-course.mjs
node scripts/build-offline.mjs
```

GitHub Actions checks the course data on pull requests and pushes to main. A successful main-branch check publishes the static site to GitHub Pages. Changes to the precached site produce a new offline release.

## Assets

The photographic banners and module illustrations were generated with the built-in ImageGen tool. The banner briefs called for a turbofan in a dark maintenance hangar and a civil aircraft wing at twilight. Module cover briefs called for pastel technical ink drawings of each subject. [Bundled assets and licence texts](assets)
