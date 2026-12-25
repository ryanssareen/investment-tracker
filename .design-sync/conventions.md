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
