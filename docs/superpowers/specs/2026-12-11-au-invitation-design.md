# AU Invitation — Design

## Intent

A small, personal, non-commercial digital invitation for someone named
AU: a playful 4-screen flow asking her to go jogging / hang out, then
letting her pick a date, time, and activities, review the plan, and
confirm it. It should feel like a cute invitation a phone-first visitor
would smile at, not a generic scheduling tool.

## Goals

- Match the recipient's favorite color (pink) and accent color (yellow,
  used sparingly) in a palette that's more considered than raw CSS
  keyword colors.
- Personalize the headline with her name, "AU".
- Feel playful and slightly flirty per the pasted spec's exact copy.
- Fully functional: every button does something real, no dead UI.
- Runs standalone with `npm run dev`, no backend.

## Non-goals / anti-goals

- No backend, auth, database, or persistence beyond in-memory React
  state for the session.
- No reproduction of the specific copyrighted sticker image the user
  referenced (a "peach cat"–style character) — an original cat
  illustration in the same visual spirit instead.
- No scheduling-app genericness: avoid dashboard-style layouts.

## Source spec

The full functional spec (screens, copy, components, interactions,
suggested file structure, functional requirements) is the pasted
request in conversation on 2026-12-11. It is thorough enough to serve
as the functional spec directly; this document adds the decisions the
conversation resolved on top of it:

### Approaches considered

Only one sensible approach existed here — the user specified the exact
stack (React + Vite + TS, Framer Motion, Lucide, CSS, hooks, no
backend) and exact screen flow already, so there was no meaningful
alternative to weigh (e.g. a router-based multi-page app vs. single-page
step state): single-page step state was chosen since there's no need
for deep-linking or browser history across an ephemeral 4-step flow.

### Palette (locked)

- Background: soft blush gradient `#FFD6E8 → #FFE8F3`
- Primary pink (buttons, headings): `#F2729D`
- Deep pink (hover/active/emphasis): `#D94C86`
- Card surface (cream): `#FFF8F0`
- Text: deep plum-brown `#4A2C3A` (better contrast on pink than black)
- Yellow accent (stars, selected-chip glow, confetti, badges only —
  kept to roughly 20% of visual weight): `#FFD54F`

### Personalization

Headline reads "Hey AU, are you free later? 👀" — all other copy
strings are used verbatim from the pasted spec.

### Cat illustration

An original SVG cat character (round peachy face, blush cheeks,
paw-heart gesture) in the spirit of the user's reference image, drawn
from scratch rather than copied, appears on the invitation screen and
optionally the confirmation screen.

### Personal media assets

The user supplied a real photo and a short video of the two of them
(from their Downloads folder), copied into `src/assets/jogging.jpg`
and `src/assets/jogging.mp4`. The photo appears as a small round
thumbnail on the Jogging activity card; the video plays looped and
muted as a decorative element on the Confirmation screen.

### Floating hearts

A decorative, non-interactive layer of small pink/yellow heart shapes
drifting upward, present (at low opacity) behind the content on every
screen.

## Constraints

- React + Vite + TypeScript, CSS Modules, Lucide React icons, Framer
  Motion, React hooks only — no Redux/router/UI kit.
- No backend or database.
- Must run via `npm run dev`.
- Past dates must be disabled in the date picker; today must remain
  selectable.
- Selections must persist when navigating back/forward between
  screens.
- Final screen must support copy-to-clipboard of the plan and a
  restart action that resets all state.

## Left to the builder

- Exact SVG path data for the cat illustration and heart shapes.
- Exact Framer Motion easing/duration values (spec says "smooth and
  lightweight").
- Component-level CSS Module class names and layout details not
  pinned above.
