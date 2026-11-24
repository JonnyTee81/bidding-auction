# Auction House — MVP Architecture

## Status

Approved architectural direction, with production payment liability and seller payout decisions unresolved.

Implementation may proceed within the architecture and milestone boundaries below. Major architectural deviations, security-sensitive tradeoffs, significant ongoing costs or vendor lock-in, and production marketplace payment arrangements require explicit approval.

## Recommended foundation

Build Auction House as a single full-stack Next.js application. Keep business-critical auction, sale, and payment state in PostgreSQL. Use managed services for authentication, payments, email, and photo storage rather than introducing separate backend services.

Recommended defaults:

- Next.js App Router and TypeScript
- Tailwind CSS, shadcn/ui, and Lucide icons
- PostgreSQL locally through Docker Compose and hosted on Neon
- Drizzle ORM and migrations
- Clerk for email/password authentication, email verification, and Google sign-in
- Stripe Checkout in test mode for the MVP payment milestone
- Stripe Connect as a future seller-payout architecture option
- Vercel for application hosting and serverless functions
- S3-compatible object storage for auction photos
- Resend or Postmark for transactional email
- Vercel Cron for eventual background processing
- Playwright for browser-based functional tests
- Vitest for unit and integration tests

Next.js Server Components should read directly from the database. Server Actions or Route Handlers should handle authenticated mutations, Stripe webhooks, and scheduled work.

## High-level application architecture

```text
Browser
  ├─ Public catalog and auction pages
  ├─ Participant, seller, and admin dashboards
  └─ Hosted Stripe Checkout

Next.js application
  ├─ Server-rendered pages
  ├─ Server Actions for authenticated mutations
  ├─ Route Handlers for webhooks and cron endpoints
  ├─ Domain services for bidding, closing, payment, and authorization
  └─ Drizzle database access

External services
  ├─ Neon PostgreSQL
  ├─ Clerk authentication
  ├─ Stripe Checkout
  ├─ Stripe Connect later, after payout decisions are approved
  ├─ Object storage for photos
  ├─ Transactional email provider
  └─ Vercel Cron
```

Avoid a separate API service, worker service, Redis instance, or event bus for the MVP. Persist retryable work in PostgreSQL using an outbox table.

Background processing should handle:

- Finalizing auctions whose end time has passed
- Creating sales and payment sessions
- Sending email notifications
- Reconciling Stripe payment state
- Retrying failed notifications and payment operations

Cron is an eventual finalizer, not the source of auction timing authority. Every bid operation must independently enforce the authoritative end time.

## Initial domain/data model

Store money as integer cents and timestamps in UTC.

### Core tables

- `participants`: Clerk user ID, profile, anonymized bidding handle, account status, and admin flag.
- `seller_profiles`: participant ID, verification status, Stripe connected-account ID, and onboarding status. This supports the future Connect path but is not required for the first milestone.
- `auctions`: seller, lifecycle status, required listing fields, fulfillment terms, starting bid, minimum increment, reserve, start/end timestamps, current high bid, and close metadata.
- `auction_photos`: auction ID, object-storage key, display order, and metadata.
- `bids`: auction ID, participant ID, amount in cents, server timestamp, sequence/ID, and optional idempotency key.
- `sales`: one-to-one with a closed auction, winning bid, buyer, and sale status.
- `payments`: sale ID, Stripe Checkout Session and PaymentIntent IDs, payment status, and timestamps.
- `fulfillments`: sale ID, method, status, tracking details, and update timestamps.
- `audit_events`: actor, action, target, reason, and before/after metadata.
- `outbox_jobs`: email and reconciliation work awaiting delivery or retry.
- `stripe_events`: Stripe event ID, type, receipt time, and processing status.

Keep the auction presentation and auction state in one `auctions` table initially. Split them only if future requirements introduce relisting, multiple presentations, or reusable inventory.

## Critical technical risks and mitigations

### Concurrent bidding

Accept bids inside a PostgreSQL transaction:

1. Lock the auction row with `SELECT ... FOR UPDATE`.
2. Compare the database/server time with the authoritative end time.
3. Validate the bid against the locked current high bid and minimum increment.
4. Insert the bid and update the auction’s current-high-bid fields in the same transaction.
5. Commit before returning success.

The auction row is the serialization point. Client-side bid values, timers, cached pages, and optimistic UI state must never determine validity.

### Authoritative closing

- Bids at or after `ends_at` are rejected regardless of cron timing.
- Expired-auction operations may finalize the auction transactionally.
- Cron periodically finalizes expired auctions that have had no traffic.
- Closing is idempotent and protected by the auction row lock.
- A unique constraint on `sales.auction_id` guarantees at most one sale.

The system may finalize an auction slightly after its displayed end time, but it must never accept a bid after that authoritative time.

### Payment reliability

Milestone 3 should use Stripe Checkout in test mode only:

- Create Checkout Sessions only on the server.
- Persist the sale and checkout identifiers before redirecting the buyer.
- Verify Stripe webhook signatures.
- Deduplicate events using a unique Stripe event ID.
- Treat webhook confirmation as authoritative, not the browser redirect.
- Make payment state transitions idempotent.
- Reconcile stale `awaiting_payment` sales with a retryable job.
- Expose failed, disputed, refunded, and defaulted payments to admins.

Stripe Connect remains a future architecture option. Its charge model, merchant-of-record position, refund and chargeback responsibility, negative-balance exposure, and seller payout timing are not approved for production and must be resolved before real-money marketplace transactions are enabled.

### Other risks

- Enforce seller, buyer, and admin authorization on the server.
- Lock core auction terms after the first bid.
- Require auditable admin actions for exceptional cancellation.
- Store photos outside the Vercel filesystem.
- Use an outbox so email failures do not roll back auction or payment state.
- Rate-limit authentication and bidding endpoints.
- Store UTC and format times only at the presentation layer.
- Avoid logging payment secrets, credentials, or unnecessary personal data.

## MVP milestones

### Milestone 1 — Running Application

Goal: establish a working, visually polished application running locally.

Deliverables:

- Next.js and TypeScript project scaffolding
- Tailwind CSS, shadcn/ui, and Lucide icons
- PostgreSQL running through Docker Compose
- Drizzle ORM configuration and initial migrations
- Seeded sample auction data
- Public auction catalog
- Auction detail page
- Basic responsive UI design system
- Initial Playwright smoke tests

Definition of done: the application starts locally, seeded auctions are visible, navigation works, and automated smoke tests pass.

### Milestone 2 — Working Auction Engine

Goal: implement and verify the core auction functionality.

Deliverables:

- Authentication and participant accounts
- Server-side authorization
- Transactional bid acceptance with concurrency protection
- Bid history
- Minimum bid increment enforcement
- Rejection of expired bids
- Authoritative auction finalization
- Idempotent winner and sale creation
- Unit, integration, and Playwright tests for critical auction workflows

Definition of done: authenticated participants can place competing bids, invalid bids are rejected, and auctions close reliably with exactly one winning outcome.

### Milestone 3 — Complete Buyer Transaction

Goal: complete the winning bidder’s purchase experience in Stripe test mode.

Deliverables:

- Stripe Checkout integration in test mode
- Checkout session creation
- Verified and idempotent Stripe webhook processing
- Payment and sale status transitions
- Buyer payment confirmation and failure states
- Automated tests for checkout and payment handling

Definition of done: a winning bidder can complete a simulated purchase, and the application reliably records the resulting payment state.

## Deferred roadmap

The following remain part of the approved product direction but are deferred beyond the first three milestones:

- Seller payout onboarding and Stripe Connect activation
- Production marketplace payment liability and payout arrangements
- Complete seller-managed fulfillment workflows
- Advanced administration and operational review tooling
- Expanded notification coverage
- Photo-upload polish and production object-storage workflows
- Anti-sniping, proxy bidding, multi-unit allocation, international commerce, automated tax, and full dispute workflows

## UI design exploration

Before scaffolding Milestone 1, conduct a lightweight design exploration focused on the catalog and auction detail experience. The exploration should produce 2–3 visually distinct directions for review, not a complete product prototype.

Use the installed skills in this order:

1. `design-prototype-builder` to create small, interactive explorations with realistic auction data, responsive layouts, and key states.
2. `frontend-design` to sharpen the selected direction into a coherent production design system and implementation guidance.
3. `web-design-guidelines` after the first UI exists to review accessibility and interface quality.

The prototype should cover:

- Catalog/search page
- Auction detail page
- Bid form and validation states
- Closed-auction and winner states
- Loading, empty, error, hover, and focus states
- Desktop and mobile layouts

Recommended design-system direction:

- Typography: a distinctive editorial display face paired with a highly legible sans-serif body face; avoid generic default typography.
- Color: an industrial marketplace palette with a strong dark ink base, warm neutral surfaces, and one high-contrast action color for bids and primary actions.
- Spacing: a consistent 4px-based scale with generous page-level spacing and tighter auction metadata groupings.
- Components: auction cards, status badges, price blocks, countdown/status treatments, bid history rows, filters, form controls, alerts, dialogs, and responsive navigation.
- Iconography: Lucide icons used consistently and paired with text labels where the meaning is not obvious.
- Motion: restrained transitions for catalog filtering, bid-state changes, and page loading; no animation should obscure auction timing or payment status.

No image-generation skill is needed initially. Real equipment photography and a restrained marketplace interface are more appropriate for the MVP.

## Implementation sequence

1. Complete and review the UI design exploration.
2. Scaffold Milestone 1 with Next.js, TypeScript, Tailwind, shadcn/ui, Lucide, Drizzle, and Docker Compose PostgreSQL.
3. Add seeded auction data, the catalog, auction detail page, responsive design system, and Playwright smoke tests.
4. Review Milestone 1 locally and confirm its definition of done.
5. Add Clerk authentication and participant synchronization for Milestone 2.
6. Add auction, bid, sale, audit, and payment schemas.
7. Implement and unit-test the transactional bid service.
8. Implement hard-close/finalization and idempotent sale creation.
9. Add bid-history UI and critical Playwright workflows.
10. Review Milestone 2 locally and confirm its definition of done.
11. Add Stripe test Checkout and signed webhook processing for Milestone 3.
12. Add payment-state UI and automated checkout/payment tests.
13. Review Milestone 3 locally and confirm its definition of done.
14. Resolve production payment liability and payout decisions before enabling real-money transactions.
15. Implement the deferred seller, fulfillment, administration, notification, and production-storage capabilities.

## Decisions requiring explicit approval

- Major architectural deviations from this document
- Security-sensitive tradeoffs
- Significant ongoing costs or vendor lock-in
- Marketplace payment liability and seller payout arrangements
- Production Stripe Connect charge model and merchant-of-record responsibilities
- Any consequential change to the approved product scope
- Any production deployment or activation of real-money transactions

The following remain sensible reversible defaults: Clerk, Neon, Stripe Checkout test mode, S3-compatible object storage, Resend/Postmark, Vercel Cron, and one Next.js application.

## References

- [Next.js App Router](https://nextjs.org/docs/app)
- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
- [Next.js mutations and Server Functions](https://nextjs.org/docs/app/getting-started/mutating-data)
- [Clerk sign-up and sign-in options](https://clerk.com/docs/guides/configure/auth-strategies/sign-up-sign-in-options)
- [Clerk Google OAuth](https://clerk.com/docs/guides/configure/auth-strategies/social-connections/google)
- [Neon](https://neon.com/docs/get-started/why-neon)
- [Stripe Connect charge types](https://docs.stripe.com/connect/charges)
- [Stripe marketplace guide](https://docs.stripe.com/connect/marketplace)
