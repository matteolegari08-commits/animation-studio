# How High Could You Jump on Other Worlds?

Use the supplied private Jump-Liam.mp3 in the root. From cinema/ with existing Studio dependencies

    python episodes/jump-mix.py ../Jump-Liam.mp3
    python render.py --episode jump --width 360 --preflight
    python produce.py jump --width 1080

The standard browser path requires Chromium. The cloud render used the same pack and stage with Mesa EGL readback. Keep audio and video outside Git.

Edit worlds in jump.js. Each row sets the start, requested peak height in meters, launch offset, displayed ascent time, palette and lighting. The common launch speed is sqrt(9.81) m/s. Effective g is derived from the requested rounded height. At physical time u the displacement is v*u - g*u*u/2. The reference is the rig origin, independent of limb poses. The Ceres apex is held to compare six illustrative 3 m floors. Globe map adapted from the Santa episode.
