ALTER TABLE "auctions" ADD COLUMN "minimum_bid_increment_cents" integer DEFAULT 2500 NOT NULL;
--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_minimum_bid_increment_positive" CHECK ("minimum_bid_increment_cents" > 0);
