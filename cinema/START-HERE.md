# Animation Studio V20 — quick start
Original cinematic Shorts, 1080x1920, 30 fps. Do not rebuild the engine.
0. Read and obey ../SECURITY.md before any production or installation. Stop and obtain explicit owner approval for new dependencies or updates.
1. Plan story, shots, actions and sound. Read ASSET-INDEX.md; inspect only relevant factories. For simple scenes use episode-api.js and episodes/library-demo.js; bespoke choreography: stage.js and one relevant episode. Keep deterministic time.
2. Create missing high-quality assets, register stable IDs per RESOURCE-WORKFLOW.md and update ASSET-INDEX.md. Test both library and production panels. Do not commit credentials, paid audio or renders.
3. From cinema install requirements per README.md. Run python render.py --episode NAME --width 360 --preflight. Inspect five PNGs in proof/NAME/360-cpu (or 360-gpu). Fix visual defects. For performance experiments see PERFORMANCE.md; keep original quality defaults.
4. Voice: Nenneri Italian (EUB39iBkSWvtMTIGWmNE) when requested. Use voice.py dry run and generate only with approval, or supplied audio. Cache identical lines. Mix music/SFX into episodes/NAME.wav. Never expose API keys.
5. python produce.py NAME --width 1080. Use --preflight if not already checked. Resume matching frames; audio-only edits reuse cache. One job at a time on low RAM.
6. Deliver MP4, HTML, source and report on separate branch. Record timings, frame cache, renderer, audio calls and user-reported allowance per BENCHMARKS.md. No automatic publishing. No unmeasured savings claims.

7. After explicit user approval, create an episode registration JSON manifest and run python cinema/register_episode.py MANIFEST (dry run), then --apply. Example: {"approved":true,"id":"episode-id","title":"Title","production":"12m","stats":"16 shots","modules":["new-module"],"assets":[{"id":"new-character-v1","module":"new-module","factory":"makeCharacter","label":"Character","category":"Personaggi","notes":"Options and animation controls"}]}. List only NEW reusable factories, omit existing IDs; include any additional bare cinema modules in modules. The script updates gallery, extension registry, index and three import maps. Do not register manually as well. Test all panels and offline build; commit manifest and generated changes on episode branch, then merge approved sources into main. Never publish paid audio or master video. No automatic YouTube publishing.

## Whatiffly production defaults
English original cinematic 3D stories. Liam TX3LPaxmHKxFdv7VOQHJ narrator/male, Libby ONj3VvKVfYlrWHLOjfGl female; no paid generation without approval. Use 1080x1920 30fps, duration as requested (do not assume 25s), no intro/outro. Prefer existing assets and palette variants; read ASSET-INDEX selectively. Preview all distinct shots and transitions at low resolution before full rendering. Record initial render and correction render separately, reused vs new assets, and measured allowance. Never claim savings without evidence. For episodes longer than 60s check compiler limits before choosing bespoke stage or extending compiler. No new dependencies without SECURITY.md approval.

## Project skills
Before producing or revising a Whatiffly episode, read `.agents/skills/whatiffly-production/SKILL.md` and `.agents/skills/render-optimization/SKILL.md` from repository root. If automatic skill discovery is unavailable, read these files explicitly. SECURITY.md and owner approval remain mandatory. These instructions do not guarantee performance improvements.

Apply `.agents/skills/token-optimizer/SKILL.md` throughout production; never omit required verification or security checks to reduce usage.

## Stickman motion and choreography
For new JSON scenes read [MOTION.md](MOTION.md) and [UAL.md](UAL.md). Preview transitions in motions.html. Use motion {"blend":0.24,"feet":true,"sync":true} at scene level for flat-ground locomotion with move keys. Set actions in time order starting at 0. Use per-action blend in seconds, sync false for manual timing and feet false for airborne actions. Leave motion and contacts absent for legacy playback. Await film.preload() before setup. Keep the 43 UAL clips separate from the 297 imported models.

For a custom scene see episodes/blue-hour.js and street-scene.js. Keep imported IDs literal in the episode source so build.pack embeds the models and their shared textures. Check poses before, at and after each transition, stance and contact, then seek out of order in the offline HTML. Follow the existing approval workflow for gallery registration and merging.
