# Auction House — Initial MVP Product Definition

## Product vision

Auction House is an open US marketplace for used and surplus computing equipment. It lets sellers publish time-limited auctions, lets verified participants compete through public bids, closes auctions authoritatively, and sends the winner through hosted payment so the seller can fulfill the lot.

## MVP scope

### Confirmed decisions

- Open marketplace; anyone may browse and register.
- Email/password and Google sign-in; email verification is required before bidding.
- A participant may buy immediately and may sell after business/identity verification and first-listing approval.
- Public catalog with keyword search and filters for category, condition, location, closing time, price, and fulfillment method.
- Simple ascending bids; no proxy bidding.
- Seller-defined starting bid and minimum increment.
- Optional reserve price; an unmet reserve produces no sale.
- Fixed auction durations of 3, 5, 7, or 14 days.
- Auctions hard-close at the authoritative server end time; late bids are rejected.
- Multiple units may be listed as one indivisible lot.
- Core terms lock after the first bid; exceptional cancellation requires admin approval.
- Immediate payment through hosted Stripe Checkout.
- Seller proceeds use Stripe Connect after successful payment.
- Seller-managed pickup or shipping, including tracking/status updates.
- Email notifications for approvals, outbids, closing, payment, shipping, and admin actions.
- Lightweight admin controls for approvals, suspensions, cancellations, payment/fulfillment review, and manual refunds.
- US-only and USD-only at launch.

### Required auction information

Title, category, condition, description, at least one photo, item location, fulfillment method, starting bid, minimum increment, and duration.

Manufacturer/model, quantity, accessories, known defects, serial-number details, and reserve price are optional or conditional.

## Core user journeys

1. **Browse and evaluate** — A visitor searches auctions, filters results, and views equipment details, condition, photos, current bid, bid history, and fulfillment options.
2. **Register and bid** — A participant signs in, verifies email, submits a valid bid, and receives email updates when outbid or when the auction closes.
3. **Sell equipment** — A participant completes seller verification, submits a listing, receives first-listing approval, and publishes a scheduled auction.
4. **Close and pay** — The system hard-closes the auction, determines whether a reserve was met, notifies the winner and seller, and sends the winner immediately to hosted checkout.
5. **Fulfill the lot** — After confirmed payment, the seller marks pickup or shipping progress and adds tracking information.
6. **Operate the marketplace** — An admin approves sellers/listings, suspends accounts, cancels exceptional auctions, reviews payment/fulfillment status, and records manual refunds or resolutions.

## Critical business invariants

- A bid is accepted only while the auction is active and before its authoritative end time.
- A valid bid must exceed the current high bid by at least the minimum increment.
- Bid ordering and current-high-bid selection are race-safe and auditable.
- The first bid makes core auction terms immutable.
- A closed auction produces at most one sale.
- A sale exists only when a valid highest bid exists and the reserve, if present, is met.
- A winning buyer must pay immediately; failed payment leaves the sale incomplete and notifies the seller.
- Stripe webhook confirmation is authoritative for payment state.
- Seller proceeds are transferred only after successful payment.
- Bidder identities are private; public bid history uses anonymized handles.
- Admin actions and exceptional changes are auditable.

## Deferred requirements

- SMS and in-app notification history.
- Anti-sniping extensions.
- Proxy bidding and per-unit lot allocation.
- Multi-country, multi-currency, automated tax, and international shipping support.
- Marketplace-managed shipping and labels.
- Long-term escrow and delayed seller payout.
- Full in-app dispute, arbitration, and buyer-protection workflows.
- Automated seller tax/compliance handling.

## Assumptions to validate

- Seller-managed fulfillment is workable for the initial marketplace audience.
- Immediate payment after winning is acceptable even though post-payment disputes are handled manually.
- Manual seller verification and first-listing approval can scale for the MVP.
- USD-only launch is sufficient for the first market.
- A single indivisible lot is adequate for common surplus-equipment sales.

## Recommended next step

Review this product baseline with the initial marketplace operator and confirm the assumptions above. Only after that review should the project move to architecture planning.
