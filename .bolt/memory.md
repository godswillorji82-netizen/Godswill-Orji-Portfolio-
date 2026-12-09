# Project memory

## Product intent & audience

- Personal portfolio site for the user ("gwillz"); audience is prospective viewers/employers viewing the owner's profile.
- Portfolio includes a profile/hero section showing a real photo of the owner with name caption and "side chips" (small info badges).

## Brand personality & voice

- Authentic, professional; real photography preferred over stylized/illustrated treatments.

## Visual design & UX direction

- Hero features a framed portrait image (fills/crops to frame) with name caption and side chips beside it.
- Subtle image styling only (slight color richness/contrast adjustments); no cartoon/anime effects — user explicitly wants the photo preserved as-is.
- Static assets live in `public/` and are referenced by absolute root paths (e.g. `/gwillz-portrait.jpg`).

## Decisions, constraints & rationale

- Framework: Vite + React.
- Uploaded portrait stored as `public/gwillz-portrait.jpg`; hero already referenced that path, so no code change was needed for the swap.
- Scope discipline: user prefers minimal-diff changes — don't touch other sections or styling unless asked.

## Open questions & assumptions

- Styling/design details of the rest of the portfolio (colors, typography) not yet observed in detail.
- Whether the subtle color/contrast adjustments on the portrait are acceptable long-term or should be removed entirely.