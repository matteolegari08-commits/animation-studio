# Animation Studio V20 — quick start
Original cinematic Shorts, 1080x1920, 30 fps. Do not rebuild the engine.
1. Plan story, shots, actions and sound. Read ASSET-INDEX.md; inspect only relevant factories. For simple scenes use episode-api.js and episodes/library-demo.js; bespoke choreography: stage.js and one relevant episode. Keep deterministic time.
2. Create missing high-quality assets, register stable IDs per RESOURCE-WORKFLOW.md and update ASSET-INDEX.md. Test both library and production panels. Do not commit credentials, paid audio or renders.
3. From cinema install requirements per README.md. Run python render.py --episode NAME --width 360 --preflight. Inspect five PNGs in proof/NAME/360-cpu (or 360-gpu). Fix visual defects. For performance experiments see PERFORMANCE.md; keep original quality defaults.
4. Voice: Nenneri Italian (EUB39iBkSWvtMTIGWmNE) when requested. Use voice.py dry run and generate only with approval, or supplied audio. Cache identical lines. Mix music/SFX into episodes/NAME.wav. Never expose API keys.
5. python produce.py NAME --width 1080. Use --preflight if not already checked. Resume matching frames; audio-only edits reuse cache. One job at a time on low RAM.
6. Deliver MP4, HTML, source and report on separate branch. Record timings, frame cache, renderer, audio calls and user-reported allowance per BENCHMARKS.md. No automatic publishing. No unmeasured savings claims.

7. After user approval, append an entry {id,title,production,stats} to cinema/gallery.json on the episode branch; id matches episodes/ID.js. Register new bare module imports in all three cinema panels if needed. Merge approved source branch into main for Pages publication; never publish paid audio or master video. No manual gallery HTML changes for new entries.
