# MoodWall Overlay Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a lightweight local music-reactive overlay prototype that can later be wrapped into a Windows desktop app without changing the visual core.

**Architecture:** Start with a zero-dependency browser prototype so the motion system and audio response are usable immediately. Keep the rendering loop, audio analysis, and control surface separated so the same core can later move into Tauri or another desktop shell. The first pass does not replace the system wallpaper; it layers ambient motion over whatever desktop context exists.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js built-in `http` server, later Tauri-compatible structure.

---

### Task 1: Create the browser prototype scaffold

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `src/main.js`
- Create: `src/styles.css`
- Create: `scripts/dev.mjs`
- Create: `.gitignore`
- Create: `README.md`

- [ ] **Step 1: Add a zero-dependency local dev server**

```js
import { createServer } from "node:http";
```

- [ ] **Step 2: Add the overlay canvas and controls**

```html
<canvas id="scene"></canvas>
<button id="startBtn">Enable mic</button>
```

- [ ] **Step 3: Add a first-pass ambient renderer**

```js
ctx.fillRect(0, 0, w, h);
```

- [ ] **Step 4: Run the server and verify the page loads**

Run: `npm run dev`
Expected: `MoodWall Overlay running at http://127.0.0.1:5173`

### Task 2: Add microphone-reactive motion

**Files:**
- Modify: `src/main.js`

- [ ] **Step 1: Request microphone access and connect an analyser**

```js
const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
```

- [ ] **Step 2: Derive a normalized audio level and beat state**

```js
state.level = state.level * 0.82 + nextLevel * 0.18;
```

- [ ] **Step 3: Drive ripples, particles, and edge glow from audio**

```js
const pulse = state.level * state.intensity;
```

- [ ] **Step 4: Verify the overlay animates with microphone input**

Run: `npm run dev`
Expected: visual intensity changes while audio plays.

### Task 3: Prepare the open-source repo surface

**Files:**
- Modify: `README.md`
- Create: `LICENSE`
- Create: `docs/design.md`

- [ ] **Step 1: Document the current scope and limitations**

```md
No wallpaper replacement in v0.1.
```

- [ ] **Step 2: Add an MIT license**

```text
MIT License
```

- [ ] **Step 3: Record the Windows-first roadmap**

```md
Windows overlay shell comes after the motion prototype.
```

- [ ] **Step 4: Commit the initial scaffold**

```bash
git add .
git commit -m "feat: scaffold moodwall overlay"
```
