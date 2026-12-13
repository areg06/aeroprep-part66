# AeroPrep

[Open the learning platform](https://areg06.github.io/aeroprep-part66/)

AeroPrep is an independent study workspace for EASA Part-66 B1 basic knowledge examinations. Choose a licence track in the sidebar to see its modules, study lessons, revision questions and exam requirements.

| Track | Aircraft                                     |
| ----- | -------------------------------------------- |
| B1.1  | Turbine aeroplanes                           |
| B1.2  | Piston aeroplanes                            |
| B1.3  | Turbine helicopters                          |
| B1.4  | Piston helicopters                           |
| B1.E  | Electric aeroplanes with MTOM below 5,700 kg |

## Studying

Open **Module library** to read a lesson, try its recall check, compare your answer with the model response and open its sources. **Question bank** provides original multiple-choice questions with immediate explanations. **Exam simulator** withholds explanations until scoring, allows flagged questions and enforces a time limit that continues across reloads.

The simulator includes original full-length practice papers in Mathematics, Electronic Fundamentals, Basic Aerodynamics, Human Factors and Aviation Legislation. Shorter timed drills are available for every applicable module. The Module 7 essay workspace provides two timed writing exercises with a key-point self-review.

**Exam requirements** shows the official counts and durations for the selected track. **My progress** keeps session results and schedules missed items for spaced recall. The default track is B1.1.

## Sources and scope

The module map uses the August 2026 consolidated continuing airworthiness regulation. Syllabus subjects, knowledge levels and basic examination requirements appear in Annex III, Appendices I and II. [EUR-Lex consolidated regulation](https://eur-lex.europa.eu/eli/reg/2014/1321/2026-08-07/eng)

The five full-length papers use the published topic distributions. Revision lessons cover selected concepts within each applicable module. Technical reading includes FAA handbooks and NASA educational material. Local study scores and essay checklists are for independent revision. Approved examinations, practical experience and the competent authority’s licensing process remain separate requirements. [EASA examination guidance](https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-22314) · [EASA basic training guidance](https://www.easa.europa.eu/en/the-agency/faqs/basic-training)

Retrieval questions, worked examples and spaced review draw on research guidance from the Institute of Education Sciences. The one-, three- and seven-day review intervals are application scheduling choices. [IES practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1)

## Local use

Serve the repository root with any static web server. With Python installed, run the following command and visit port 8000 on localhost.

```sh
python3 -m http.server 8000
```

The site uses plain HTML, CSS and browser JavaScript. GitHub Pages serves the main branch from the repository root. Assets and fonts are bundled locally. Progress, bookmarks and essay drafts are stored in the current browser and are cleared if its site data is deleted.

## Assets

The photographic banners and module illustrations were generated with the built-in ImageGen tool. The banner briefs called for a turbofan in a dark maintenance hangar and a civil aircraft wing at twilight. The module cover briefs called for pastel technical ink drawings of the subjects in each module. The finished assets are in [assets](assets). DM Sans and Lucide licence texts are included alongside them.
