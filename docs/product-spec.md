# Auction House MVP Product Specification

## Product summary

Auction House is an open, US-only marketplace for used and surplus computing equipment. Sellers publish time-limited auctions; verified participants compete through public ascending bids; the system closes auctions authoritatively; winners pay immediately through hosted checkout; and sellers manage fulfillment.

## Users and access

- Anyone may browse the public auction catalog.
- A participant must verify an email address before bidding.
- Sign-in supports email/password and Google.
- A participant may buy immediately after verification.
- Seller publishing requires business/identity verification and admin approval of the first listing.
- Admins can approve, suspend, cancel, review, and record manual resolutions.

## Auction lifecycle

1. A seller creates a draft auction with required listing data.
2. The first seller listing is submitted for admin approval.
3. An approved auction is scheduled for a 3, 5, 7, or 14-day duration.
4. Participants place simple ascending bids.
5. The first bid locks core auction terms.
6. The system hard-closes the auction at the authoritative server end time.
7. If a valid highest bid exists and the reserve is met, a sale is created.
8. The winner immediately enters Stripe Checkout.
9. Successful payment is confirmed by Stripe webhook; seller proceeds transfer through Stripe Connect.
10. The seller fulfills by pickup or shipping and records tracking/status.

## Required listing data

Title, category, condition, description, at least one photo, item location, fulfillment method, starting bid, minimum increment, and auction duration.

Optional or conditional data includes manufacturer/model, quantity, accessories, known defects, serial-number details, and reserve price.

## Bid rules

- Bids show anonymized bidder handles, amounts, and timestamps.
- A bid must exceed the current high bid by at least the minimum increment.
- The authoritative server clock determines whether a bid is timely.
- Late bids are rejected.
- An unmet reserve produces no sale.
- Sellers cannot materially edit or freely cancel an auction after its first bid; exceptional cancellation requires admin approval and an audit trail.

## Payments and fulfillment

- Stripe Checkout is used for immediate winner payment.
- Stripe webhooks are authoritative for payment confirmation.
- Stripe Connect transfers proceeds after successful payment; the marketplace is not long-term escrow.
- Seller-managed fulfillment supports pickup, shipping, or both.
- Buyers and sellers receive email notifications for approval, outbid, closure, payment, shipping, and administrative events.

## MVP exclusions

SMS, multi-country/currency support, proxy bidding, per-unit allocation, automated tax compliance, full dispute/arbitration workflows, marketplace-managed shipping, and long-term escrow.

## Nonfunctional requirements

- Auction closing and bid acceptance must be authoritative and race-safe.
- Payment state must be reconciled from signed webhook events and remain auditable.
- Authorization must protect seller, buyer, and admin operations.
- Core auction changes and exceptional admin actions require an audit trail.
- No credentials, payment secrets, or unnecessary personal data may be committed or logged.
