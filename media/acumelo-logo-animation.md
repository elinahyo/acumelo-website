# Acumelo logo animation

Prepared on 2026-12-07 from the user's completed Higgsfield export.

## Transfer asset

- Repository: `elinahyo/acumelo-website`
- Branch: `codex/acumelo-logo-animation`
- File: `assets/brand/acumelo-logo-loop.mp4`
- Video: H.264/AVC, yuv420p, 1440 × 1440, 24 fps, 288 frames.
- Duration: exactly 12.000000 seconds; no audio stream.
- Size: 2,675,283 bytes. MP4 metadata is moved to the beginning for web playback.
- SHA-256: `b97126535046d374d7d89b7ffc1b42537a6b634b37027ce15c5da4067902ee4a`

The original export was HEVC, 1440 × 1440, 24 fps, 289 frames,
12.041667 seconds, no audio, 2,161,914 bytes. Original SHA-256:
`765469cc514c405b94fc2ec7f146a66c8322636c1c6002366c679d168396aa4f`.
It is preserved separately in the delivery workspace. The web derivative was
transcoded to H.264 and trimmed by its final frame to meet the 12-second length.
The choreography, initial particle timing, faint background shading and colours
remain those of the supplied Higgsfield export. No new generation is claimed.

## Intended placement

On `https://acumelo.com/`, replace the **right-hand `.stage` element** containing
the blue/coral forms, orbits and labels. Keep the left hero copy, logo/header,
language switching, course fields and business footer unchanged.

The public coming-soon page is different from the website currently tracked on
this repository's `main`. This branch stores the transferable video and this
guide; it does not replace that unrelated homepage or publish the domain.

A local integration was prepared from the public landing page in
`/workspace/acumelo-video-delivery/site`. The publication bundle is
`/workspace/acumelo-video-delivery/acumelo-landing-with-animation.zip` in the
originating Codex task. These are task-local artifacts, not GitHub file paths.
Obtain the actual deployment source before publishing.

The prepared integration:

- Plays silently and loops, with `muted`, `loop` and `playsinline`.
- Provides an English/Korean pause/play button.
- Leaves a static logo and avoids automatic loading/playback when the browser
  requests reduced motion; explicit play is still available.
- Pauses outside the viewport or when the page is hidden.
- Falls back to the logo if the video cannot load.
- Uses the existing responsive stage geometry and softly fades the video edges.

## Validation performed

`ffprobe` confirmed the properties above. Full FFmpeg decoding completed without
errors. Representative frames show particles, the Acumelo symbol, the uppercase
ACUMELO word and the return to a near-empty shaded background.

The local integration passed 8 browser checks in headless Chromium: unchanged
content outside the stage; playback, controls and language switching at 320,
390, 768 and 1440 px; an actual end-to-start loop; reduced-motion behaviour with
explicit play; and fallback when the MP4 request is blocked. No JavaScript
errors were observed. Desktop and mobile screenshots were inspected. These
checks validate the local integration, not deployment on the live domain or
pixel-perfect compliance with the original creative brief.

Do not commit authentication details, expiring signed URLs or private archive
locations when passing this asset to another task.
