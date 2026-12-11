# AU Invitation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a standalone React + Vite + TypeScript 4-screen playful
invitation app (invite → schedule → review → confirm) for "AU", with
no backend, matching the pasted spec's copy and the locked palette.

**Architecture:** Single-page app with no router. `App.tsx` holds a
`step` enum and an `InvitationState` object in `useState`, passing data
and callbacks down to one page component per step. Pages compose
smaller presentational/interactive components. Framer Motion handles
screen transitions and micro-interactions; CSS Modules hold per-component
styles; a few pure functions in `utils/date.ts` handle date logic and
are the only pieces that need isolated unit tests beyond component
interaction tests.

**Tech Stack:** React 18, Vite, TypeScript, CSS Modules, lucide-react,
framer-motion, Vitest + @testing-library/react for tests.

**Spec:** `docs/superpowers/specs/2026-12-11-au-invitation-design.md`
(and the pasted functional spec it references)

## Global Constraints

- Stack is React + Vite + TypeScript, CSS Modules, lucide-react icons,
  framer-motion, React hooks only — no router, no Redux, no UI kit.
- No backend, no database, no authentication.
- App must run via `npm run dev`.
- Headline on screen 1 is exactly "Hey AU, are you free later? 👀".
- Palette is locked: background gradient `#FFD6E8 → #FFE8F3`, primary
  pink `#F2729D`, deep pink `#D94C86`, cream surface `#FFF8F0`, text
  `#4A2C3A`, yellow accent `#FFD54F` used only for small highlights
  (~20% of visual weight, never as a dominant background).
- Activities are exactly: 🏃 Jogging, 🚶 Walking, ☕ Coffee afterward,
  🍜 Grab something to eat, 🌿 Just hang out — multi-select.
  Cat illustration is an original SVG drawing (round peachy face, blush
  cheeks, paw-heart pose) — never a copy of the user's reference image.
- Past dates are disabled in the date picker; today is selectable.
- Selections (date, time, activities, message) persist across
  forward/back navigation between screens.
- No decorative/fake buttons — every control does something real.
- `src/assets/jogging.jpg` and `src/assets/jogging.mp4` are real personal
  photo/video assets the user supplied (already copied into place) —
  the Jogging `ActivityCard` shows the photo as a small round thumbnail
  (Task 8), and the Confirmation screen plays the video, looped and
  muted, as a decorative element (Task 10). Vite's default
  `vite-env.d.ts` (`/// <reference types="vite/client" />`) already
  declares modules for `.jpg`/`.mp4` imports — no extra type
  declaration file is needed.

## Review Focus

- Clicking "Continue" on the schedule screen with no date, no time, or
  no activity selected must be blocked (button disabled), not proceed
  with empty data — covered in Task 8.
- Today's date must remain selectable in the date picker (only dates
  strictly before today are disabled) — covered in Task 3.
- Deselecting every previously-chosen activity must disable "Continue"
  again rather than leaving it enabled from an earlier valid state —
  covered in Task 8.
- Clicking "Change schedule" from the Review screen must restore the
  previously entered date/time/activities/message, not reset them —
  covered in Task 9/11.
- Clicking "restart" on the Confirmation screen must reset all state
  (date, time, activities, message, step) to initial empty values, not
  carry data into a new invitation — covered in Task 11.

---

## File Structure

```
package.json, vite.config.ts, tsconfig.json, index.html
src/
  main.tsx
  App.tsx
  index.css                         (CSS variables for the palette, global reset)
  types/invitation.ts                (ActivityId, ScheduleData, InvitationStep types)
  utils/date.ts                      (isPastDate, formatDateDisplay, formatTimeDisplay)
  components/
    ProgressIndicator.tsx / .module.css
    FloatingHearts.tsx / .module.css
    CatIllustration.tsx / .module.css
    InvitationCard.tsx / .module.css
    ActivityCard.tsx / .module.css
    SchedulePicker.tsx / .module.css
    PlanSummary.tsx / .module.css
    Confetti.tsx / .module.css
  pages/
    InvitationPage.tsx / .module.css
    SchedulePage.tsx / .module.css
    ReviewPage.tsx / .module.css
    ConfirmationPage.tsx / .module.css
  assets/
    jogging.jpg                      (real photo, used as a thumbnail on the Jogging ActivityCard)
    jogging.mp4                      (real video, played looped/muted on the Confirmation screen)
```

---

### Task 1: Project scaffold

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`,
  `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/App.tsx`
  (placeholder), `src/index.css` (palette CSS variables only)
- Create: `vitest.config.ts`, `src/setupTests.ts`

**Interfaces:**
- Produces: a running Vite dev server and a working `npm run test`
  (Vitest + jsdom + @testing-library/react + @testing-library/jest-dom)
  command for every later task to build on.

- [ ] **Step 1: Scaffold with `npm create vite@latest . -- --template react-ts`**

Run in the project root (already empty). Accept the generated
`package.json`, `tsconfig.json`, `index.html`, `src/main.tsx`.

- [ ] **Step 2: Install runtime and dev dependencies**

```bash
npm install framer-motion lucide-react
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

- [ ] **Step 3: Add `vitest.config.ts`**

Configure `test.environment: 'jsdom'`, `test.globals: true`,
`test.setupFiles: ['./src/setupTests.ts']`. `src/setupTests.ts`
imports `@testing-library/jest-dom`.

- [ ] **Step 4: Add palette CSS variables to `src/index.css`**

Define `:root` custom properties: `--color-bg-start: #FFD6E8`,
`--color-bg-end: #FFE8F3`, `--color-primary: #F2729D`,
`--color-primary-deep: #D94C86`, `--color-surface: #FFF8F0`,
`--color-text: #4A2C3A`, `--color-accent-yellow: #FFD54F`. Set
`body` background to `linear-gradient(135deg, var(--color-bg-start), var(--color-bg-end))`
and base font/color.

- [ ] **Step 5: Verify dev server and test runner both start**

Run: `npm run dev -- --port 5173 &` then curl `http://localhost:5173`
(or just confirm the process starts without error and stop it); run
`npm run test -- --run`
Expected: Vite prints a local URL; Vitest reports "No test files found"
without erroring.

- [ ] **Step 6: Commit**

`src/assets/jogging.jpg` and `src/assets/jogging.mp4` (user-supplied
personal photo/video) are already present in the working tree from
before this plan was written — `git add -A` picks them up along with
the scaffold.

```bash
git init
git add -A
git commit -m "chore: scaffold Vite React TS project with test runner"
```

---

### Task 2: Shared types

**Files:**
- Create: `src/types/invitation.ts`

**Interfaces:**
- Produces:
  ```ts
  export type ActivityId = 'jogging' | 'walking' | 'coffee' | 'food' | 'hangout';
  export interface Activity { id: ActivityId; label: string; emoji: string; }
  export interface ScheduleData {
    date: Date | null;
    time: string | null;      // e.g. "15:30" or a suggested-chip label
    activities: ActivityId[];
    message: string;
  }
  export type InvitationStep = 'invite' | 'schedule' | 'review' | 'confirmation';
  export const ACTIVITIES: Activity[]; // the 5 activities, exact labels/emoji from spec
  ```
  Used by every later task.

- [ ] **Step 1: Write `src/types/invitation.ts`**

Define the types and `ACTIVITIES` constant exactly as above, with
labels "Jogging", "Walking", "Coffee afterward", "Grab something to
eat", "Just hang out" and emoji 🏃 🚶 ☕ 🍜 🌿 in that order.

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/types/invitation.ts
git commit -m "feat: add shared invitation types"
```

---

### Task 3: Date utilities

**Files:**
- Create: `src/utils/date.ts`
- Test: `src/utils/date.test.ts`

**Interfaces:**
- Consumes: nothing (pure functions over `Date`/`string`).
- Produces:
  ```ts
  export function isPastDate(date: Date, today?: Date): boolean;
  export function formatDateDisplay(date: Date): string;  // e.g. "Sat, Dec 13"
  export function formatTimeDisplay(time: string): string; // "15:30" -> "3:30 PM"
  ```
  Consumed by `SchedulePicker` (Task 8) and `PlanSummary` (Task 9).

- [ ] **Step 1: Write failing tests**

```ts
import { isPastDate, formatDateDisplay, formatTimeDisplay } from './date';

test('isPastDate returns true for yesterday', () => {
  const today = new Date(2026, 11, 11);
  const yesterday = new Date(2026, 11, 10);
  expect(isPastDate(yesterday, today)).toBe(true);
});

test('isPastDate returns false for today', () => {
  const today = new Date(2026, 11, 11);
  expect(isPastDate(new Date(2026, 11, 11), today)).toBe(false);
});

test('isPastDate returns false for a future date', () => {
  const today = new Date(2026, 11, 11);
  expect(isPastDate(new Date(2026, 11, 12), today)).toBe(false);
});

test('formatDateDisplay formats as weekday, month, day', () => {
  expect(formatDateDisplay(new Date(2026, 11, 13))).toBe('Sun, Dec 13');
});

test('formatTimeDisplay converts 24h to 12h with AM/PM', () => {
  expect(formatTimeDisplay('15:30')).toBe('3:30 PM');
  expect(formatTimeDisplay('09:00')).toBe('9:00 AM');
});
```

- [ ] **Step 2: Run tests, verify they fail**

Run: `npm run test -- --run date.test.ts`
Expected: FAIL (module/functions not defined).

- [ ] **Step 3: Implement the three functions in `src/utils/date.ts`**

Compare only year/month/day for `isPastDate` (ignore time-of-day) so
"today" is never disabled. Use `Intl.DateTimeFormat` or manual
weekday/month arrays for the two formatters — exact string shapes are
pinned by the tests above.

- [ ] **Step 4: Run tests, verify they pass**

Run: `npm run test -- --run date.test.ts`
Expected: PASS (all 5 tests).

- [ ] **Step 5: Commit**

```bash
git add src/utils/date.ts src/utils/date.test.ts
git commit -m "feat: add date utilities with past-date and formatting tests"
```

---

### Task 4: ProgressIndicator component

**Files:**
- Create: `src/components/ProgressIndicator.tsx`, `.module.css`
- Test: `src/components/ProgressIndicator.test.tsx`

**Interfaces:**
- Consumes: `InvitationStep` from Task 2.
- Produces: `ProgressIndicator({ currentStep: InvitationStep }): JSX.Element`,
  rendering 4 step dots/labels in a fixed order
  `['invite', 'schedule', 'review', 'confirmation']`. Consumed by every
  page in Tasks 7–10 (or by `App.tsx` in Task 11 wrapping all pages).

- [ ] **Step 1: Write failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { ProgressIndicator } from './ProgressIndicator';

test('marks the current step as active and earlier steps as complete', () => {
  render(<ProgressIndicator currentStep="review" />);
  const steps = screen.getAllByTestId(/progress-step-/);
  expect(steps).toHaveLength(4);
  expect(steps[2]).toHaveAttribute('data-state', 'active');
  expect(steps[0]).toHaveAttribute('data-state', 'complete');
  expect(steps[3]).toHaveAttribute('data-state', 'upcoming');
});
```

- [ ] **Step 2: Run test, verify it fails**

Run: `npm run test -- --run ProgressIndicator.test.tsx`
Expected: FAIL (component not defined).

- [ ] **Step 3: Implement `ProgressIndicator` in `src/components/ProgressIndicator.tsx`**

Map the 4-step order to index, give each step dot
`data-testid={\`progress-step-${index}\`}` and
`data-state="complete" | "active" | "upcoming"` based on comparison
with `currentStep`'s index. Style with the primary/deep-pink/cream
palette in `.module.css`.

- [ ] **Step 4: Run test, verify it passes**

Run: `npm run test -- --run ProgressIndicator.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/ProgressIndicator.tsx src/components/ProgressIndicator.module.css src/components/ProgressIndicator.test.tsx
git commit -m "feat: add step progress indicator"
```

---

### Task 5: FloatingHearts background decoration

**Files:**
- Create: `src/components/FloatingHearts.tsx`, `.module.css`

**Interfaces:**
- Consumes: nothing (purely decorative, no props).
- Produces: `<FloatingHearts />`, an absolutely-positioned,
  `pointer-events: none`, `aria-hidden="true"` layer of drifting heart
  shapes. Used by `App.tsx` (Task 11) once, behind all page content.

This component is purely decorative with no conditional logic, so it
gets a manual verification step instead of an automated test (per the
plan's task right-sizing: a snapshot test here would only pin exact
SVG coordinates and catch nothing meaningful).

- [ ] **Step 1: Implement `FloatingHearts` in `src/components/FloatingHearts.tsx`**

Render 8-12 small heart shapes (inline SVG path or CSS clip-path),
each wrapped in a `framer-motion` `motion.div` animating `y` from
`100%` to `-20%` and `opacity` in a loop, with randomized `left`,
`delay`, and `duration` per heart, mixing `--color-primary` and
`--color-accent-yellow` fills (roughly 4:1 pink:yellow to keep yellow
at ~20%). Root element has `aria-hidden="true"` and
`className={styles.layer}` with `position: fixed; inset: 0;
pointer-events: none; z-index: 0;` in the CSS module.

- [ ] **Step 2: Manually verify in the browser**

Run: `npm run dev`, temporarily render `<FloatingHearts />` alone in
`App.tsx`, open the dev server URL.
Expected: small pink/yellow hearts drift upward continuously without
blocking clicks on anything beneath them. Revert the temporary render.

- [ ] **Step 3: Commit**

```bash
git add src/components/FloatingHearts.tsx src/components/FloatingHearts.module.css
git commit -m "feat: add floating hearts background decoration"
```

---

### Task 6: CatIllustration component

**Files:**
- Create: `src/components/CatIllustration.tsx`, `.module.css`

**Interfaces:**
- Consumes: nothing (optional `className?: string` prop only).
- Produces: `<CatIllustration className?: string />`, an original
  inline SVG cat (round peachy face, two blush cheeks, closed-eye happy
  expression, paws forming a heart shape). Used by `InvitationPage`
  (Task 7) and optionally `ConfirmationPage` (Task 10).

Purely visual with no logic branches — manual verification step
instead of an automated test, same reasoning as Task 5.

- [ ] **Step 1: Implement `CatIllustration` in `src/components/CatIllustration.tsx`**

Build the cat as inline SVG `path`/`circle`/`ellipse` elements (peachy
fill `#FFDAB9`-range color, blush circles in `--color-primary` at low
opacity, dark outline strokes in `--color-text`), sized via CSS to
~160-220px, optionally wrapped in a `framer-motion` subtle idle
bounce/breathe animation.

- [ ] **Step 2: Manually verify in the browser**

Run: `npm run dev`, temporarily render `<CatIllustration />` in
`App.tsx`.
Expected: a recognizable cute round cat with blush cheeks and a
paw-heart gesture, original artwork (not the user's reference image).
Revert the temporary render.

- [ ] **Step 3: Commit**

```bash
git add src/components/CatIllustration.tsx src/components/CatIllustration.module.css
git commit -m "feat: add original cat illustration component"
```

---

### Task 7: Screen 1 — InvitationCard + InvitationPage

**Files:**
- Create: `src/components/InvitationCard.tsx`, `.module.css`
- Create: `src/pages/InvitationPage.tsx`, `.module.css`
- Test: `src/pages/InvitationPage.test.tsx`

**Interfaces:**
- Consumes: `CatIllustration` (Task 6), `FloatingHearts` is mounted
  once by `App.tsx`, not here.
- Produces:
  ```ts
  interface InvitationPageProps { onAccept: () => void; }
  export function InvitationPage(props: InvitationPageProps): JSX.Element;
  ```
  Consumed by `App.tsx` (Task 11) for the `'invite'` step.

- [ ] **Step 1: Write failing tests**

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InvitationPage } from './InvitationPage';

test('renders the exact headline and supporting message', () => {
  render(<InvitationPage onAccept={() => {}} />);
  expect(screen.getByText('Hey AU, are you free later? 👀')).toBeInTheDocument();
  expect(screen.getByText(/maybe we could go jogging together/i)).toBeInTheDocument();
});

test('"tell me more" reveals the playful extra message without calling onAccept', async () => {
  const onAccept = vi.fn();
  render(<InvitationPage onAccept={onAccept} />);
  await userEvent.click(screen.getByRole('button', { name: /tell me more/i }));
  expect(screen.getByTestId('extra-message')).toBeInTheDocument();
  expect(onAccept).not.toHaveBeenCalled();
});

test('clicking "YES" calls onAccept', async () => {
  const onAccept = vi.fn();
  render(<InvitationPage onAccept={onAccept} />);
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }));
  expect(onAccept).toHaveBeenCalledTimes(1);
});
```

- [ ] **Step 2: Run tests, verify they fail**

Run: `npm run test -- --run InvitationPage.test.tsx`
Expected: FAIL (component not defined).

- [ ] **Step 3: Implement `InvitationCard` and `InvitationPage`**

`InvitationCard` is the presentational card: headline "Hey AU, are you
free later? 👀", supporting text "I was thinking... maybe we could go
jogging together? Or simply hang out after?", two buttons "YES! Let's
go! 💚" and "Hmm, tell me more 👀", a `CatIllustration`, and
(on "tell me more" click, local `useState<boolean>`) a revealed extra
message element with `data-testid="extra-message"`. Wrap entrance in a
`framer-motion` fade/slide-in. `InvitationPage` renders `InvitationCard`
and forwards `onAccept` to its YES button's `onClick`.

- [ ] **Step 4: Run tests, verify they pass**

Run: `npm run test -- --run InvitationPage.test.tsx`
Expected: PASS (all 3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/InvitationCard.tsx src/components/InvitationCard.module.css src/pages/InvitationPage.tsx src/pages/InvitationPage.module.css src/pages/InvitationPage.test.tsx
git commit -m "feat: add invitation screen with accept/reveal interactions"
```

---

### Task 8: Screen 2 — ActivityCard + SchedulePicker + SchedulePage

**Files:**
- Create: `src/components/ActivityCard.tsx`, `.module.css`
- Create: `src/components/SchedulePicker.tsx`, `.module.css`
- Create: `src/pages/SchedulePage.tsx`, `.module.css`
- Test: `src/pages/SchedulePage.test.tsx`

**Interfaces:**
- Consumes: `ScheduleData`, `ACTIVITIES` (Task 2), `isPastDate` (Task 3).
- Produces:
  ```ts
  interface SchedulePageProps {
    initialData: ScheduleData;
    onContinue: (data: ScheduleData) => void;
    onBack: () => void;
  }
  export function SchedulePage(props: SchedulePageProps): JSX.Element;
  ```
  Consumed by `App.tsx` (Task 11) for the `'schedule'` step; `onContinue`
  receives the fully-filled `ScheduleData` to store in app state.

- [ ] **Step 1: Write failing tests**

```tsx
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SchedulePage } from './SchedulePage';
import type { ScheduleData } from '../types/invitation';

const empty: ScheduleData = { date: null, time: null, activities: [], message: '' };

test('Continue is disabled until a date, a time, and an activity are chosen', async () => {
  const onContinue = vi.fn();
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />);
  const continueBtn = screen.getByRole('button', { name: /continue/i });
  expect(continueBtn).toBeDisabled();

  await userEvent.click(screen.getByRole('button', { name: /jogging/i }));
  expect(continueBtn).toBeDisabled();

  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }));
  expect(continueBtn).toBeDisabled();

  const dateInput = screen.getByLabelText(/preferred date/i);
  await userEvent.type(dateInput, '2026-12-20');
  expect(continueBtn).toBeEnabled();
});

test('deselecting the only chosen activity disables Continue again', async () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />);
  const jog = screen.getByRole('button', { name: /jogging/i });
  await userEvent.click(jog);
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }));
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20');
  expect(screen.getByRole('button', { name: /continue/i })).toBeEnabled();

  await userEvent.click(jog); // deselect
  expect(screen.getByRole('button', { name: /continue/i })).toBeDisabled();
});

test('multiple activities can be selected at once', async () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />);
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }));
  await userEvent.click(screen.getByRole('button', { name: /coffee afterward/i }));
  expect(screen.getByRole('button', { name: /jogging/i })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: /coffee afterward/i })).toHaveAttribute('aria-pressed', 'true');
});

test('the Jogging card shows the personal photo thumbnail, others do not', () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />);
  const joggingCard = screen.getByRole('button', { name: /jogging/i });
  expect(within(joggingCard).getByAltText(/jogging memory/i)).toBeInTheDocument();
  const walkingCard = screen.getByRole('button', { name: /walking/i });
  expect(within(walkingCard).queryByRole('img')).not.toBeInTheDocument();
});

test('the date input rejects a past date', async () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />);
  const dateInput = screen.getByLabelText(/preferred date/i) as HTMLInputElement;
  expect(dateInput.min).toBe(new Date().toISOString().slice(0, 10));
});

test('submitting calls onContinue with the selected data', async () => {
  const onContinue = vi.fn();
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />);
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }));
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }));
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20');
  await userEvent.click(screen.getByRole('button', { name: /continue/i }));
  expect(onContinue).toHaveBeenCalledWith(
    expect.objectContaining({ activities: ['jogging'], time: '15:00' })
  );
});
```

- [ ] **Step 2: Run tests, verify they fail**

Run: `npm run test -- --run SchedulePage.test.tsx`
Expected: FAIL (components not defined).

- [ ] **Step 3: Implement `ActivityCard`, `SchedulePicker`, `SchedulePage`**

`ActivityCard({ activity: Activity, selected: boolean, onToggle: () => void })`
renders a button with `aria-pressed={selected}` and toggles on click.
When `activity.id === 'jogging'`, it also renders
`import joggingPhoto from '../assets/jogging.jpg'` as a small round
`<img src={joggingPhoto} alt="Jogging memory" />` thumbnail next to the
emoji/label (every other activity renders no image).
`SchedulePicker({ value: ScheduleData, onChange: (data: ScheduleData) => void })`
renders: a labeled native `<input type="date" id="preferred-date">`
with `<label htmlFor="preferred-date">Preferred date</label>` and
`min` set to today's ISO date (using `isPastDate`'s today-reference
logic to compute it, not by disabling individual days); suggested time
chips (e.g. "9:00 AM", "3:00 PM", "6:00 PM" mapped to 24h values)
rendered as buttons that set `value.time`; a grid of `ActivityCard`s
from `ACTIVITIES` reflecting/toggling `value.activities`; a message
`<textarea>` labeled "Anything else I should know? 😊" bound to
`value.message`. `SchedulePage` holds `useState<ScheduleData>(initialData)`,
renders heading "Okay, let's make it happen! ✨", the picker, a
disabled-until-valid "Continue 💚" button (valid = date, time, and at
least one activity all set) calling `onContinue(data)`, and a back
control calling `onBack()`.

- [ ] **Step 4: Run tests, verify they pass**

Run: `npm run test -- --run SchedulePage.test.tsx`
Expected: PASS (all 5 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/ActivityCard.tsx src/components/ActivityCard.module.css src/components/SchedulePicker.tsx src/components/SchedulePicker.module.css src/pages/SchedulePage.tsx src/pages/SchedulePage.module.css src/pages/SchedulePage.test.tsx
git commit -m "feat: add schedule screen with date, time, and activity selection"
```

---

### Task 9: Screen 3 — PlanSummary + ReviewPage

**Files:**
- Create: `src/components/PlanSummary.tsx`, `.module.css`
- Create: `src/pages/ReviewPage.tsx`, `.module.css`
- Test: `src/pages/ReviewPage.test.tsx`

**Interfaces:**
- Consumes: `ScheduleData`, `ACTIVITIES` (Task 2),
  `formatDateDisplay`/`formatTimeDisplay` (Task 3).
- Produces:
  ```ts
  interface ReviewPageProps {
    data: ScheduleData;
    onConfirm: () => void;
    onChangeSchedule: () => void;
  }
  export function ReviewPage(props: ReviewPageProps): JSX.Element;
  ```
  Consumed by `App.tsx` (Task 11) for the `'review'` step;
  `onChangeSchedule` must take the user back to `SchedulePage` with
  `data` still intact (state lives in `App.tsx`, not here).

- [ ] **Step 1: Write failing tests**

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReviewPage } from './ReviewPage';
import type { ScheduleData } from '../types/invitation';

const filled: ScheduleData = {
  date: new Date(2026, 11, 20),
  time: '15:00',
  activities: ['jogging', 'coffee'],
  message: 'Bring snacks!',
};

test('renders the formatted date, time, activity labels, and message', () => {
  render(<ReviewPage data={filled} onConfirm={() => {}} onChangeSchedule={() => {}} />);
  expect(screen.getByText('Sun, Dec 20')).toBeInTheDocument();
  expect(screen.getByText('3:00 PM')).toBeInTheDocument();
  expect(screen.getByText(/jogging/i)).toBeInTheDocument();
  expect(screen.getByText(/coffee afterward/i)).toBeInTheDocument();
  expect(screen.getByText('Bring snacks!')).toBeInTheDocument();
});

test('"Looks good!" calls onConfirm', async () => {
  const onConfirm = vi.fn();
  render(<ReviewPage data={filled} onConfirm={onConfirm} onChangeSchedule={() => {}} />);
  await userEvent.click(screen.getByRole('button', { name: /looks good/i }));
  expect(onConfirm).toHaveBeenCalledTimes(1);
});

test('"Change schedule" calls onChangeSchedule', async () => {
  const onChangeSchedule = vi.fn();
  render(<ReviewPage data={filled} onConfirm={() => {}} onChangeSchedule={onChangeSchedule} />);
  await userEvent.click(screen.getByRole('button', { name: /change schedule/i }));
  expect(onChangeSchedule).toHaveBeenCalledTimes(1);
});
```

- [ ] **Step 2: Run tests, verify they fail**

Run: `npm run test -- --run ReviewPage.test.tsx`
Expected: FAIL (components not defined).

- [ ] **Step 3: Implement `PlanSummary` and `ReviewPage`**

`PlanSummary({ data: ScheduleData })` renders heading "Here's our
little plan! 🥰" and the formatted date/time (via Task 3 helpers),
each selected activity's emoji+label (looked up from `ACTIVITIES`),
and the message if non-empty. `ReviewPage` renders `PlanSummary` plus
"Looks good!" (→ `onConfirm`) and "Change schedule" (→
`onChangeSchedule`) buttons.

- [ ] **Step 4: Run tests, verify they pass**

Run: `npm run test -- --run ReviewPage.test.tsx`
Expected: PASS (all 3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/PlanSummary.tsx src/components/PlanSummary.module.css src/pages/ReviewPage.tsx src/pages/ReviewPage.module.css src/pages/ReviewPage.test.tsx
git commit -m "feat: add review screen summarizing the selected plan"
```

---

### Task 10: Screen 4 — Confetti + ConfirmationPage

**Files:**
- Create: `src/components/Confetti.tsx`, `.module.css`
- Create: `src/pages/ConfirmationPage.tsx`, `.module.css`
- Test: `src/pages/ConfirmationPage.test.tsx`

**Interfaces:**
- Consumes: `ScheduleData`, `formatDateDisplay`/`formatTimeDisplay`
  (Task 3), `ACTIVITIES` (Task 2).
- Produces:
  ```ts
  export function buildShareText(data: ScheduleData): string;
  interface ConfirmationPageProps { data: ScheduleData; onRestart: () => void; }
  export function ConfirmationPage(props: ConfirmationPageProps): JSX.Element;
  ```
  Consumed by `App.tsx` (Task 11) for the `'confirmation'` step.

- [ ] **Step 1: Write failing tests**

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmationPage, buildShareText } from './ConfirmationPage';
import type { ScheduleData } from '../types/invitation';

const filled: ScheduleData = {
  date: new Date(2026, 11, 20),
  time: '15:00',
  activities: ['jogging'],
  message: '',
};

test('buildShareText includes the formatted date, time, and activities', () => {
  const text = buildShareText(filled);
  expect(text).toContain('Sun, Dec 20');
  expect(text).toContain('3:00 PM');
  expect(text).toContain('Jogging');
});

test('renders the celebratory heading and supporting message', () => {
  render(<ConfirmationPage data={filled} onRestart={() => {}} />);
  expect(screen.getByText("Yay! It's a plan! 🎉")).toBeInTheDocument();
  expect(screen.getByText(/don't forget your running shoes/i)).toBeInTheDocument();
});

test('renders the looped, muted jogging video', () => {
  render(<ConfirmationPage data={filled} onRestart={() => {}} />);
  const video = screen.getByTestId('jogging-video') as HTMLVideoElement;
  expect(video).toHaveAttribute('loop');
  expect(video.muted).toBe(true);
  expect(video.autoplay).toBe(true);
});

test('copy button writes the share text to the clipboard', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.assign(navigator, { clipboard: { writeText } });
  render(<ConfirmationPage data={filled} onRestart={() => {}} />);
  await userEvent.click(screen.getByRole('button', { name: /copy/i }));
  expect(writeText).toHaveBeenCalledWith(buildShareText(filled));
});

test('restart button calls onRestart', async () => {
  const onRestart = vi.fn();
  render(<ConfirmationPage data={filled} onRestart={onRestart} />);
  await userEvent.click(screen.getByRole('button', { name: /restart/i }));
  expect(onRestart).toHaveBeenCalledTimes(1);
});
```

- [ ] **Step 2: Run tests, verify they fail**

Run: `npm run test -- --run ConfirmationPage.test.tsx`
Expected: FAIL (components not defined).

- [ ] **Step 3: Implement `Confetti`, `buildShareText`, `ConfirmationPage`**

`Confetti` is a decorative `framer-motion` burst of falling
pink/yellow/cream pieces, mounted once on entrance (no props beyond
optional `active?: boolean`). `buildShareText(data)` returns a
multi-line string like
`"Our plan:\n📅 Sun, Dec 20\n🕒 3:00 PM\n🏃 Jogging"` (message line
appended only if non-empty). `ConfirmationPage` renders heading "Yay!
It's a plan! 🎉", message "Looking forward to spending some time with
you. Don't forget your running shoes! 👟", `Confetti`, an
`import joggingVideo from '../assets/jogging.mp4'` rendered as
`<video data-testid="jogging-video" src={joggingVideo} autoPlay loop muted playsInline />`
in a small rounded card, a "Copy" button calling
`navigator.clipboard.writeText(buildShareText(data))`, and a "Restart"
button calling `onRestart`.

- [ ] **Step 4: Run tests, verify they pass**

Run: `npm run test -- --run ConfirmationPage.test.tsx`
Expected: PASS (all 4 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/Confetti.tsx src/components/Confetti.module.css src/pages/ConfirmationPage.tsx src/pages/ConfirmationPage.module.css src/pages/ConfirmationPage.test.tsx
git commit -m "feat: add confirmation screen with clipboard copy and restart"
```

---

### Task 11: App assembly — step state and navigation

**Files:**
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

**Interfaces:**
- Consumes: `InvitationPage` (Task 7), `SchedulePage` (Task 8),
  `ReviewPage` (Task 9), `ConfirmationPage` (Task 10),
  `ProgressIndicator` (Task 4), `FloatingHearts` (Task 5),
  `InvitationStep`/`ScheduleData` (Task 2).
- Produces: the assembled `App` component, the integration surface
  nothing else depends on.

- [ ] **Step 1: Write failing integration test**

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('full flow: accept, schedule, review, confirm, then restart resets state', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }));

  await userEvent.click(screen.getByRole('button', { name: /jogging/i }));
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }));
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20');
  await userEvent.click(screen.getByRole('button', { name: /continue/i }));

  expect(screen.getByText(/jogging/i)).toBeInTheDocument(); // review screen
  await userEvent.click(screen.getByRole('button', { name: /looks good/i }));

  expect(screen.getByText("Yay! It's a plan! 🎉")).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: /restart/i }));

  expect(screen.getByText('Hey AU, are you free later? 👀')).toBeInTheDocument();
});

test('"Change schedule" from review preserves previously entered data', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }));
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }));
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }));
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20');
  await userEvent.click(screen.getByRole('button', { name: /continue/i }));
  await userEvent.click(screen.getByRole('button', { name: /change schedule/i }));

  expect(screen.getByLabelText(/preferred date/i)).toHaveValue('2026-12-20');
  expect(screen.getByRole('button', { name: /jogging/i })).toHaveAttribute('aria-pressed', 'true');
});
```

- [ ] **Step 2: Run tests, verify they fail**

Run: `npm run test -- --run App.test.tsx`
Expected: FAIL (current `App` is still the Vite placeholder).

- [ ] **Step 3: Implement `App.tsx`**

`useState<InvitationStep>('invite')` and
`useState<ScheduleData>({ date: null, time: null, activities: [], message: '' })`.
Render `FloatingHearts` once, then switch on `step`: `'invite'` →
`InvitationPage` with `onAccept={() => setStep('schedule')}`;
`'schedule'` → `SchedulePage` with `initialData={scheduleData}`,
`onContinue={(data) => { setScheduleData(data); setStep('review'); }}`,
`onBack={() => setStep('invite')}`; `'review'` → `ReviewPage` with
`data={scheduleData}`, `onConfirm={() => setStep('confirmation')}`,
`onChangeSchedule={() => setStep('schedule')}`; `'confirmation'` →
`ConfirmationPage` with `data={scheduleData}`,
`onRestart={() => { setStep('invite'); setScheduleData(initial empty value); }}`.
Render `<ProgressIndicator currentStep={step} />` above the active page
except on `'invite'` (per spec, the progress indicator is for the
scheduling flow).

- [ ] **Step 4: Run tests, verify they pass**

Run: `npm run test -- --run App.test.tsx`
Expected: PASS (both tests).

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/App.test.tsx
git commit -m "feat: wire up full invitation flow in App"
```

---

### Task 12: Final polish and production build

**Files:**
- Modify: `src/index.css` (any remaining global/responsive rules)
- Modify: any component CSS Module needing a mobile breakpoint pass

- [ ] **Step 1: Run the full test suite**

Run: `npm run test -- --run`
Expected: all tests across every task pass.

- [ ] **Step 2: Add a mobile breakpoint pass**

Add `@media (max-width: 480px)` rules to card/page CSS Modules so
cards go full-width with reduced padding, activity grid drops to 1-2
columns, and text sizes step down — no new component, pure CSS pass
over existing files.

- [ ] **Step 3: Run a production build**

Run: `npm run build`
Expected: builds without TypeScript or bundler errors.

- [ ] **Step 4: Manual visual pass in the browser**

Run: `npm run dev`, open the URL, click through all 4 screens on a
narrow (mobile-width) viewport and a wide one.
Expected: palette matches the locked hex values, yellow appears only
as small accents, hearts drift continuously, cat illustration and
confetti render, no layout overflow at either width.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: responsive polish and verify production build"
```
