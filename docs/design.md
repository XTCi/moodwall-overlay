# MoodWall Overlay Design

MoodWall Overlay is a local ambient layer for an existing desktop wallpaper.
It does not ship wallpaper content and does not replace the user's configured
wallpaper. The first release focuses on audio-reactive visual effects that can
later run inside a Windows desktop overlay window.

## Product Scope

The tool should make a personal computer feel more alive while music is
playing. The initial user is a single person using their own computer, so the
product optimizes for low setup friction, local processing, and a small visual
surface instead of account systems, content libraries, or cloud sync.

## MVP Behavior

- Render a full-screen transparent-style visual layer.
- Ask for microphone access only after the user clicks the enable button.
- Analyze audio locally with the browser Web Audio API.
- Drive edge glow, ripple bursts, and floating particles from the audio level.
- Keep controls small and removable later when the project becomes a native
  overlay.

## Current Limitation

The browser prototype cannot attach itself between the Windows wallpaper and
normal application windows. That behavior belongs in the desktop shell phase.
The current version proves the visual and audio core first.

## Desktop Roadmap

The Windows implementation should wrap the visual core in a native window that
is borderless, transparent, mouse-pass-through, and positioned near the desktop
layer. The Rust or native layer should own platform behavior while the web layer
continues to own audio analysis and rendering.
