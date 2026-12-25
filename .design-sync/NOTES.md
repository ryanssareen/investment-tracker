# design-sync notes — investment-tracker

This repo is a **Next.js app**, not a published component library. The Claude
Design sync extracts the reusable UI primitives in `src/components/ui/` and
ships them as a design system.

## Build (how the bundle is produced)
- `bash .design-sync/build-ds.sh` (recorded as `cfg.buildCmd`) emits `ds-lib/`:
  a mini-package compiled from `src/components/ui/index.ts` with `tsc`
  (`.js` + `.d.ts` so the converter can discover components), plus
  `ds-lib/ds.css` — the Tailwind-compiled stylesheet.
- The `.d.ts` discovery globs `<pkgRoot>/**/*.d.ts`, and fast-glob skips
  dot-dirs, so the dist MUST live in a non-dot dir (`ds-lib/`), and it carries
  its own `package.json` with a `name` so the converter roots `PKG_DIR` there.
- `cfg.cssEntry` is bounded to `PKG_DIR` (`ds-lib/`), so the generated CSS is
  written to `ds-lib/ds.css` and referenced as `"ds.css"`.
- Tailwind CSS comes from `.design-sync/tailwind.ds.cjs` (mirrors the theme
  colors from the repo's `tailwind.config.ts`) + `.design-sync/ds-input.css`
  (carries the dark-navy `html,body` background that the components need).
  Content is scoped to `src/components/ui/**` and `.design-sync/previews/**`,
  so preview classes are included. **If you change `tailwind.config.ts` colors,
  mirror them into `.design-sync/tailwind.ds.cjs`.**
- Node is installed locally at `~/.local/node` (this machine had no node).

## Converter invocation
```
node .ds-sync/package-build.mjs --config .design-sync/config.json \
  --node-modules ./node_modules --entry ./ds-lib/index.js --out ./ds-bundle
DS_CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  node .ds-sync/package-validate.mjs ./ds-bundle
```
- Render check uses the **system Google Chrome** via `DS_CHROMIUM_PATH` (the
  `playwright` npm package is installed in `.ds-sync/` WITHOUT browsers —
  `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`). No 200MB Chromium download.

## Component scope
- 9 carded components: Button, Input, Card, Modal, Tabs, Loading, LoadingScreen,
  ErrorMessage, EmptyState.
- The compound sub-parts (CardHeader/Title/Description/Content, TabsList/
  Trigger/Content) are excluded from cards via `componentSrcMap: null` but
  remain in the bundle (`window.InvestmentTracker.*`) and are showcased composed
  inside the Card and Tabs cards.
- Modal & LoadingScreen use `cfg.overrides.cardMode: "single"` (overlay /
  full-screen) so they render inside the card.

## Known component bug (source, NOT the sync) — ACTION FOR THE USER
- `src/components/ui/Loading.tsx` styles `size="lg"` with `border-3`, which is
  **not a Tailwind utility** (only border / border-2 / border-4 / border-8
  exist). So a large spinner renders with **zero border width = invisible**.
  This affects `Loading size="lg"` AND `LoadingScreen` (which hardcodes lg).
  Faithful behavior is preserved (the DS renders exactly as the app does — we
  did NOT add `border-3` to the bundle CSS, which would make designs render
  differently from the shipped app). Fix in source: change `border-3` →
  `border-4`, then re-sync. The Loading "Sizes" card shows sm/md only.

## Known render warns
- (none recorded)

## Re-sync risks (what can silently go stale)
- **Theme drift:** `.design-sync/tailwind.ds.cjs` duplicates the color palette
  from `tailwind.config.ts`. A palette change in the app won't reach the bundle
  until mirrored here.
- **New ui components:** adding a file under `src/components/ui/` and exporting
  it from `index.ts` auto-includes it on the next build (tsc re-emits, discovery
  re-scans). New compound sub-parts you want hidden need `componentSrcMap: null`.
- **The `border-3` bug:** if the user fixes it, drop the lg caveat from
  `previews/Loading.tsx` and re-add lg to the Sizes story.
- Previews use mostly inline styles (not Tailwind classes) for layout glue, so
  they don't depend on extra utilities being in the bundle CSS.
