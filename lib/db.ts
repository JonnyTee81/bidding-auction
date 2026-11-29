import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@/db/schema";

const databaseUrl = process.env.DATABASE_URL ?? "postgres://auction_house:auction_house@localhost:5432/auction_house";

export const usesDemoCatalog = !process.env.DATABASE_URL && (
  process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV === "preview"
);

declare global {
  // eslint-disable-next-line no-var
  var auctionHousePool: Pool | undefined;
}

const pool = globalThis.auctionHousePool ?? new Pool({ connectionString: databaseUrl });
if (process.env.NODE_ENV !== "production") globalThis.auctionHousePool = pool;

export const db = drizzle(pool, { schema });
