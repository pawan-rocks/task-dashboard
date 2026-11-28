# Architecture

Feature-based layout. Each feature is a self-contained module, so it can be owned, tested or extracted on its own.

```
src/
  app/            Routing only. Each page.tsx renders one feature view.
    (app)/        Route group with the sidebar shell (layout.tsx).
  features/
    <feature>/
      <Feature>Page.tsx   Page view composed from the feature's components
      components/         UI used only by this feature (incl. its charts)
      data.ts             Feature data and types
      index.ts            Public API. Import features only through this file.
  shared/
    ui.ts         TantuUI re-exports ("use client" boundary)
    components/   Reusable UI: Card, Icon, Avatar, Progress, StatusPage
    charts/       Highcharts wrapper and color tokens
    layout/       App shell pieces: Sidebar, Header
```

Rules
- `app/` imports from `features/*` (via `index.ts`) and `shared/*` only.
- `features/*` import from `shared/*`. They do not import from other features.
- `shared/*` never imports from `features/*`.
