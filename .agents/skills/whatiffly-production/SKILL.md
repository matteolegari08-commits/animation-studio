---
name: whatiffly-production
description: Produce, revise or validate original Whatiffly cinematic 3D Shorts using Animation Studio, existing assets, English narration and the approved delivery workflow.
---
# Whatiffly production
From repository root, read SECURITY.md and cinema/START-HERE.md first. Security and explicit owner approvals override convenience.
1. Confirm story, duration and rule-consistent twist; plan shots and sound. Default 1080x1920, 30 fps, English, no intro/outro. Do not assume 25 seconds.
2. Read cinema/ASSET-INDEX.md selectively; reuse existing factories and variants. Use episode-api.js for simple scenes or stage.js for bespoke choreography. Check compiler duration limits.
3. Keep deterministic time. Create only necessary new assets with stable IDs. Follow RESOURCE-WORKFLOW.md; defer registration to approved manifest workflow, avoiding duplicate manual registration.
4. Apply render-optimization skill. Inspect all distinct shots and transitions at low resolution before full rendering.
5. Liam TX3LPaxmHKxFdv7VOQHJ narrator/male; Libby ONj3VvKVfYlrWHLOjfGl female. Obtain approval before paid generation; cache identical lines, mix original music/SFX, verify subtitles and sync.
6. Deliver MP4, offline HTML, source on separate branch and benchmark. Verify duration, frames, audio and offline operation. Record initial and correction render times, reused/new assets, voice calls and user-reported allowance. Never invent savings.
7. Only after owner approval run registration manifest dry run then apply per START-HERE; test panels and offline build before merging. Never commit paid audio, masters or secrets. No automatic publishing.

## Motion
For Stickman choreography read cinema/MOTION.md and UAL.md. Keep clip IDs separate from model IDs. Use motion for optional blending, feet and sync with move on flat ground. Begin ordered actions at zero, override blend per action and check guard, turns and contacts on the actual character. Keep the legacy path for existing episodes unless revising their motion. Compare in motions.html and test the exported JSON in Production.
