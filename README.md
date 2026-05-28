# MoodWall Overlay

Music-reactive ambient overlay for an existing desktop wallpaper.

This first version is a lightweight local web prototype:

- microphone-driven motion
- edge glow
- floating particles
- ripple bursts
- no wallpaper replacement
- no network upload

## Run

```bash
npm run dev
```

Open the local URL printed in the terminal, allow microphone access, and use the on-screen controls.

## Privacy

Audio is analyzed locally in the browser. The prototype does not upload audio,
images, or settings.

## Roadmap

- local browser prototype first
- wrap into a desktop shell next
- add Windows overlay and mouse passthrough after that
