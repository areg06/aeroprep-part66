---
name: aeroprep-script-breakdown
description: Map a public YouTube lesson to a Part-66 topic, a retrieval question and verifiable chapter links.
license: MIT
source: https://github.com/TubeLabHQ/youtube-research-skills/tree/9573e36cdaa06bb0cf9c2a53aa473d214f992c8f/skills/script-breakdown
required-fields: id module topic title channel focus chapters takeaway
---

# Break down a study video

Adapted from TubeLab's script-breakdown for editorial review with public data. See ../LICENSE-TubeLab.

1. Check the public video, creator, thumbnail and description. Select a specific syllabus topic from the course notes. Reject promotional filler and material unsuitable for theoretical study.
2. Use creator captions where available to check what the opening promises and how the explanation develops. Turn that promise into one original question a learner can answer after watching.
3. Trace the demonstration, comparison and conclusion. Use the creator's chapter times, in whole seconds. Give each a short original label describing what to look for. If there is no reliable timing, use an empty array. Keep captions and media outside the repository.
4. Record the exact public title and channel for identity checks. Add the item to one of the packs in scripts/video-research/watchlist/config.json. Write a short answer to the study question in the takeaway field. For a featured lesson add an optional short cue as the third element of each chapter.
5. Run npm run videos:refresh and review the digest. Test the topic quiz and chapter links before release. A chapter link is a study aid. Treat regulatory claims as needing a current primary source.
