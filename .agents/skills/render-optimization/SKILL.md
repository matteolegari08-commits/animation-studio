---
name: render-optimization
description: Benchmark and optimize Animation Studio rendering, frame caching, scene complexity and low-memory workflows without sacrificing verified visual quality.
---
# Render optimization
Read SECURITY.md, cinema/PERFORMANCE.md and cinema/BENCHMARKS.md. Inspect current render.py and produce.py options before running. No new dependencies without approval.
- Establish baseline with same episode, resolution, renderer, settings and hardware. Distinguish sample PNG benchmark from full JPEG render; requested GPU is not proof of acceleration.
- Preflight at width 360 using render.py --episode NAME --width 360 --preflight from cinema; inspect proof images and all distinct shots/transitions before full render.
- Reuse existing assets; this reduces development work but does not guarantee faster rendering. Batch repeated static geometry only with equivalent materials, transforms, visibility and shadow flags. Preserve animated and transparent objects.
- Run one render at a time on low RAM. Keep original quality defaults. Profile before reducing shadows, particles or geometry; compare visual proofs and reject regressions.
- Use produce.py NAME --width 1080 from cinema. Resume only matching frame caches; audio-only changes may reuse frames. Invalidate affected caches when visual inputs change; do not reuse stale frames.
- Verify final frame count (duration x 30), duration, resolution, sync and offline HTML. Record actual renderer, generated/reused frames, initial/correction render time, encoding time and total production time. Report measured allowance separately; unknown values remain unknown.
- Compare like-for-like runs before claiming speedup. If tools unavailable, disclose untested changes; do not install anything without approval.

## Motion
For motion changes preflight both sides of each transition and contact. Seek the same instants out of order offline and compare frames. Measure horizontal ankle drift over identical support windows and trajectories. Report the detection method and sample count. Separate renderer submission time from GPU readback, encoding and mux time. Do not extrapolate the Blue Hour benchmark to other scenes.
