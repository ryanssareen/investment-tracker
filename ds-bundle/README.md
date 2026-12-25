# Investment Tracker UI — how to build with this design system

A small, **dark-themed financial UI kit** (React + Tailwind). Components are
imported from the bundle global `window.InvestmentTracker` and styled with
Tailwind utility classes against a custom theme.

## Setup — no provider, but a dark canvas is required
There is **no provider to wrap**: every component is self-contained (`Tabs`
supplies its own context internally). The one hard requirement is the
**background**: these components use light text and translucent surfaces and are
designed to sit on the dark navy app background. The bundled `styles.css` sets
`html, body { background: #0f172a }` — keep page/section backgrounds dark
(`bg-background`, `bg-background-secondary`) or text will be unreadable.

## Styling idiom — Tailwind utilities + this theme's custom tokens
Style with Tailwind utility classes. Beyond stock Tailwind, this DS defines a
custom palette (use these exact names):

| Family | Classes | Use |
|---|---|---|
| Brand green | `bg-primary-600` `hover:bg-primary-700` `text-primary-400` `ring-primary-500` (scale `50`–`950`) | primary actions, positive accents |
| App surfaces | `bg-background` (`#0f172a`) · `bg-background-secondary` (`#1e293b`) · `bg-background-tertiary` (`#334155`) | page / card / inset surfaces |
| Text | `text-slate-100` (headings) · `text-slate-300` / `text-slate-400` (body/muted) | dark-theme text ramp |
| Semantic | `text-positive` / `text-negative` (gain/loss), `bg-red-500/10` (alert) | financial up/down, errors |

Radii are generous (`rounded-lg`, `rounded-xl`). Prefer composing real DS
components over hand-rolling; use utilities only for layout glue (flex/grid/gap).

## Components & composition
- **Button** — `variant` `primary|secondary|danger|ghost`, `size` `sm|md|lg`,
  `isLoading`. Plus native button props.
- **Input** — `label`, `error`, native input props. Renders label + field +
  error text; red border in the error state.
- **Card** — compose with `CardHeader` / `CardTitle` / `CardDescription` /
  `CardContent`. `variant` `default|bordered`.
- **Tabs** — compose `Tabs` (`defaultValue`) > `TabsList` > `TabsTrigger value`
  and `TabsContent value`. Self-managing.
- **Modal** — portal overlay; controlled by `isOpen` + `onClose`, optional
  `title`. Put form/actions in children.
- **Loading** / **LoadingScreen** — spinner / full-screen loader. **Caveat:**
  `size="lg"` currently renders with no visible ring (source uses an undefined
  `border-3` class); use `sm` or `md`.
- **ErrorMessage** (`title`, `message`, `onRetry`) and **EmptyState**
  (`icon`, `title`, `description`, `action`) for empty/error views.

## Where the truth lives
Read the bound `styles.css` (and its `@import`ed `_ds_bundle.css`) for the exact
compiled tokens, and each component's `<Name>.d.ts` (the prop contract) and
`<Name>.prompt.md` before composing.

## One idiomatic snippet
```jsx
<Card>
  <CardHeader>
    <CardTitle>Portfolio summary</CardTitle>
    <CardDescription>Updated moments ago</CardDescription>
  </CardHeader>
  <CardContent>
    <div className="text-3xl font-bold text-slate-100">$48,219.55</div>
    <div className="text-sm text-positive mt-1">+$1,204.32 (2.56%) today</div>
    <Button variant="primary" className="mt-4">Buy shares</Button>
  </CardContent>
</Card>
```

# InvestmentTracker (investment-tracker@0.1.0)

This design system is the published investment-tracker React library, bundled as a single
browser global. All 9 components are the real upstream code.

## Where things are

- `_ds_bundle.js` — the whole-DS bundle at the project root; loads every component to `window.InvestmentTracker`. First line is a `/* @ds-bundle: … */` metadata header.
- `styles.css` — the single stylesheet entry: it `@import`s the tokens, fonts, and component styles (`_ds_bundle.css`). Link this one file.
- `components/<group>/<Name>/<Name>.prompt.md` (example JSX + variants), `<Name>.d.ts` (types), `<Name>.html` (variant grid).
- `tokens/*.css` — CSS custom properties, names verbatim from upstream.
- `fonts/` — `@font-face` files + `fonts.css` (when the package ships fonts).

For a specific component, `read_file("components/<group>/<Name>/<Name>.prompt.md")`.

## Loading

Add these two lines to your page once (React must be on the page first):

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
```

Components are then available at `window.InvestmentTracker.*`. Mount into a dedicated child node (e.g. `<div id="ds-root">`), not the host page's own React root, so the two trees don't collide:

```jsx
const { Button } = window.InvestmentTracker;
ReactDOM.createRoot(document.getElementById('ds-root')).render(<Button />);
```

## Tokens

64 CSS custom properties from investment-tracker. Names are
preserved verbatim from upstream. They are declared inside `_ds_bundle.css` (this DS ships one compiled stylesheet rather than separate token files).

- **color** (8): `--tw-border-spacing-x`, `--tw-border-spacing-y`, `--tw-ring-offset-color`, …
- **spacing** (3): `--tw-ring-inset`, `--tw-space-x-reverse`, `--tw-space-y-reverse`
- **shadow** (4): `--tw-ring-offset-shadow`, `--tw-ring-shadow`, `--tw-shadow`, …
- **other** (49): `--tw-translate-x`, `--tw-translate-y`, `--tw-rotate`, …

## Components

### general
- `Button`
- `Card`
- `EmptyState`
- `ErrorMessage`
- `Input`
- `Loading`
- `LoadingScreen`
- `Modal`
- `Tabs`
