# Auction House Domain

Auction House is a marketplace for time-limited auctions of used and surplus computing equipment. This glossary defines the domain terms used across product, operations, and implementation.

## Marketplace

**Participant**:
A verified person or organization that can browse, bid, or—after seller approval—publish auctions.
_Avoid_: Account, customer, user role

**Seller**:
A participant approved to publish auctions and receive proceeds from completed sales.
_Avoid_: Vendor, merchant

**Buyer**:
A participant who places bids and may pay for a won auction.
_Avoid_: Customer, bidder (when referring to the party rather than an action)

**Auction**:
A time-limited offer for one indivisible lot of equipment, won by the highest valid bid when the auction closes.
_Avoid_: Listing (use Listing only for the published presentation of an auction)

**Lot**:
The complete group of equipment sold together by one auction; multiple units in a lot are never allocated separately.
_Avoid_: Item, inventory line

**Bid**:
A public monetary offer by a buyer that exceeds the current high bid by at least the auction's minimum increment.
_Avoid_: Offer, proxy bid

**Reserve price**:
An optional minimum amount that must be met for an auction to produce a sale.
_Avoid_: Floor price, minimum bid

**Winning bid**:
The highest valid bid recorded when an auction closes, provided any reserve price has been met.
_Avoid_: Final offer

## Sale and fulfillment

**Sale**:
The completed commercial outcome created when an auction closes with a qualifying winning bid.
_Avoid_: Order, transaction

**Checkout**:
The hosted payment experience through which a winning buyer pays immediately after an auction closes.
_Avoid_: Invoice, payment page

**Fulfillment**:
The seller-managed process of making a purchased lot available for pickup or shipping and recording its progress.
_Avoid_: Delivery (which may be only one fulfillment method)

**Defaulted sale**:
A sale that cannot complete because the winning buyer did not successfully pay.
_Avoid_: Canceled sale

## Operations

**Hard close**:
The authoritative transition that closes an auction at its server-defined end time and rejects later bids.
_Avoid_: Soft close, auction timeout

**Admin**:
An authorized marketplace operator who approves sellers and first listings, manages exceptional cases, and records operational decisions.
_Avoid_: Moderator (unless only content moderation is meant)

**Core auction terms**:
The starting bid, minimum increment, timing, condition, and fulfillment terms that cannot be materially changed after the first bid.
_Avoid_: Listing metadata
