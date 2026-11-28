# Auction House — UI Design Specification

## Selected direction

**Prototype A — Premium Minimalist** is the approved visual foundation for the MVP UI.

It presents surplus computing equipment with the calm confidence of a refined commerce experience: warm paper backgrounds, editorial serif headlines, restrained terracotta accents, generous whitespace, and image-led auction cards. This direction is the clearest fit for building trust around used equipment while leaving room for auction urgency through restrained countdown and bid treatments.

Prototype A reference: `prototypes/index.html` with `?direction=a`.

The refined prototype remains isolated under `prototypes/`; it is review tooling, not production application code. Use `?direction=a&mobile=1` to inspect the constrained mobile frame.

## Design principles

- **Trust before urgency.** Make condition, location, fulfillment, bid amount, and time remaining easy to scan before asking for action.
- **Equipment is the hero.** Use large, neutral product imagery and avoid decorative UI that competes with the lot.
- **Editorial restraint.** Prefer whitespace, thin rules, warm neutrals, and one purposeful accent over dense ornament.
- **Progressive detail.** Catalog cards support discovery; the detail view adds specifications, gallery, bid history, and bidding context.
- **Explicit auction state.** Active, ending soon, closed, validation error, and accepted bid states must be visually and textually distinct.
- **Server-authoritative language.** UI timers and bid states are presentation only; production copy must not imply that client state determines bid validity.

## Tokens

### Color

Use CSS variables or Tailwind theme tokens so the palette can be adjusted without changing component structure.

| Token | Value | Use |
| --- | --- | --- |
| `background` | `#F7F4EE` | Page canvas / warm paper |
| `surface` | `#FFFDF8` | Cards, panels, elevated controls |
| `foreground` | `#2A2926` | Primary text and headings |
| `muted` | `#687078` | Supporting text, labels, metadata |
| `border` | `#DDD8CF` | Rules, input borders, card outlines |
| `accent` | `#A46138` | Primary action, active tab, brand mark |
| `accent-soft` | `#F1E4DA` | Selected/quiet accent backgrounds |
| `success` | `#27744D` | Accepted bid / positive completion |
| `danger` | `#C43D2D` | Below-minimum bid / urgent expiry |
| `warning` | `#9A671B` | Reserve or attention state |

Ensure text and controls meet WCAG 2.2 AA contrast. Do not use color alone to communicate auction state.

### Typography

- Display/headline: `Iowan Old Style`, then `Georgia`, then a platform serif fallback. Use for the hero and auction detail title, with regular weight, tight tracking, and compact line height.
- UI/body: `Avenir Next`, then `Avenir`, then a neutral sans fallback. Use for navigation, labels, metadata, body copy, and controls.
- Kicker/metadata: UI sans, 10–12px, uppercase where appropriate, `0.12–0.16em` tracking.
- Money: UI sans, semibold/bold, tight tracking. Keep currency and amount visually grouped.

Recommended type scale: `12 / 14 / 16 / 19 / 28 / 44 / 72` with responsive `clamp()` for hero and detail titles.

### Shape, spacing, and elevation

- Base spacing unit: 4px; use 8px and 16px as the common rhythm.
- Page gutters: 4vw desktop; 18px mobile.
- Content max width: approximately 1240px.
- Card/panel radius: 20px for primary surfaces; 11px for inputs and thumbnails; pill radius for compact status and filters.
- Borders: 1px `border`; use shadows sparingly (`0 18px 50px rgba(24,27,33,.08)`) for bid panels and hover elevation.
- Primary catalog grid: 3 columns desktop, 1 column mobile. Detail view: image/gallery plus bid/content column desktop, single flow mobile.

## Component conventions

Use Tailwind CSS and shadcn/ui conventions for production implementation. Keep components small and composable; avoid introducing a custom design-system abstraction until repeated usage justifies it.

- **Navigation:** sticky, translucent warm-paper header with brand mark, primary links, sign-in action, and account affordance. Provide a mobile menu with an explicit accessible name.
- **Buttons:** pill-shaped primary and quiet buttons in A. Primary actions use `accent` with a visible focus ring; quiet actions use `surface` plus `border`. Include hover, pressed, disabled, and loading states.
- **Inputs:** large, rounded, warm-paper field with visible label, helper text, focus ring, invalid border/message, and numeric input semantics for bids.
- **Cards:** neutral image area, compact category/condition tag, location and bid count metadata, title, current bid, and time remaining. Entire card is keyboard-focusable through one semantic link.
- **Bid panel:** current bid, remaining time, next minimum bid, labelled bid input, validation message, primary submit action, and a clear “simulated” or authentication state in prototype-only contexts.
- **Countdown:** display compactly in cards; display with a paired label in the detail bid panel. In production, derive validity from server time rather than client countdown state.
- **Status indicators:** combine text with color/icon; examples: `Auction closed`, `Bid accepted`, `Minimum bid not met`, `Reserve not met`.
- **Bid history:** anonymized handles only, amount, relative timestamp, and a current-high-bid marker. Never expose bidder identity.
- **Gallery:** large image first, compact thumbnail row, selected state with an outline, descriptive accessible labels, and a clear indication when imagery is illustrative or simulated.
- **Icons:** use Lucide React in production. Use icons for navigation, back, status, close, and bid actions; pair meaningful icons with text and provide accessible names for icon-only controls.
- **Prototype affordances:** the exploration includes a mobile menu, persistent search/filter empty state, selectable gallery thumbnails, information tabs, simulated bid validation/success, and a closed-auction preview. The floating direction/state control is review tooling only and must not ship.

## Responsive behavior

- **Desktop (1024px+):** three-column catalog, two-column detail, generous editorial hero, sticky top navigation.
- **Tablet (768–1023px):** two-column catalog where space allows; reduce hero scale and gaps; preserve two-column detail only when the bid panel remains readable.
- **Mobile (<768px):** one-column catalog and detail flow, 18px gutters, compact header, full-width search and primary bid action, stacked specification strip, horizontally scrollable thumbnails/tabs where needed.
- Never allow the bid control, current price, or countdown to fall below the fold without a clear path to action. Keep primary actions at least 44px high.
- Avoid fixed overlays in production. The prototype’s floating direction/state control is review tooling only.

## Accessibility and interaction requirements

- Use semantic landmarks, heading hierarchy, labelled form controls, and real links/buttons.
- Provide `:focus-visible` treatment with at least a 3px outline and sufficient contrast.
- Support keyboard navigation through catalog cards, gallery controls, filters, bid input, and submit action.
- Announce validation and bid-result messages with `role="alert"` or `role="status"` as appropriate.
- Do not rely on red/green alone; include text for active, closed, invalid, and accepted states.
- Respect `prefers-reduced-motion`; keep hover elevation and transitions optional.
- Use anonymized bidder handles in public history and avoid exposing sensitive seller/buyer information.
- Treat authentication, verified-email checks, bid acceptance, expiry, and closing as server-side concerns in production.

## Important interaction patterns

- **Catalog → detail:** clicking or keyboard-activating a card opens the lot detail with gallery, specs, current bid, countdown, and bid history.
- **Bid validation:** the client can show immediate minimum-bid guidance, but the server must revalidate current high bid, increment, authorization, and authoritative end time.
- **Accepted bid:** show a success message and updated high-bid state only after the server confirms acceptance.
- **Closed auction:** replace the bid form with final bid/status, winner/payment next step where authorized, and a link back to active auctions.
- **Filters/search:** preserve selected filter state and make empty results recoverable with a clear reset action.
- **Loading/error/empty:** production routes should have skeleton/loading, recoverable error, and no-results states using the same layout tokens.

## Prototype verification notes

The selected prototype is a static browser exploration. Browser verification covered:

- desktop catalog rendering in the Premium Minimalist direction;
- catalog-to-detail navigation;
- below-minimum bid validation and accepted-bid feedback;
- gallery thumbnail selection and bid-history tab selection;
- search no-results and reset-to-active behavior;
- closed-auction preview;
- mobile catalog rendering, constrained headline sizing, and mobile navigation open/close behavior.

It does not authenticate users, persist bids, run a real countdown, enforce server rules, process payments, or connect to a backend. Loading, network-error, and authentication-gated production states remain implementation work and should use the same layout/tokens.

## Implementation handoff

Prototype A is ready to guide Milestone 1 implementation. Translate the tokens and patterns above into the approved Next.js/Tailwind/shadcn foundation, preserve the public catalog → auction-detail hierarchy, and add Playwright coverage for catalog-to-detail navigation, responsive navigation, bid validation, verified-email gating, authoritative expiration, and closed-auction rendering.
