---
name: aeroprep-niche-watchlist
description: Refresh the AeroPrep video watchlist and review public metadata changes before a course release.
license: MIT
source: https://github.com/TubeLabHQ/youtube-research-skills/tree/9573e36cdaa06bb0cf9c2a53aa473d214f992c8f/skills/niche-watchlist
tracked-fields: channelId channel title duration
---

# Maintain a Part-66 watchlist

Adapted from TubeLab's niche-watchlist for public metadata. See ../LICENSE-TubeLab.

1. Read scripts/video-research/watchlist/config.json and the previous state.json if present. The search scope for each subject is a fixed set of editor-approved video IDs.
2. Run npm run videos:refresh on demand. Omega checks each ID once, compares the tracked fields with the last successful snapshot and writes a dated digest. Treat the first snapshot as a baseline.
3. Review changed titles, creators and timings against the original lesson. Recheck any missing or restricted video in a browser before replacing it. Keep the last successful catalogue when availability or identity is uncertain.
4. Use the script breakdown skill for replacements. Run npm run build and npm test after changes. This watchlist measures changes to the course reading list. It has no subscriber, trend or advertising data.
