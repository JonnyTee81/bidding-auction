import "dotenv/config";
import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db } from "../lib/db";
import { assertSafeLocalResetTarget } from "../lib/reset-safety";
import { seed } from "./seed";

const databaseUrl = process.env.DATABASE_URL ?? "postgres://auction_house:auction_house@localhost:5432/auction_house";

async function main() {
  assertSafeLocalResetTarget(databaseUrl, {
    allowLocalDbReset: process.env.ALLOW_LOCAL_DB_RESET,
    nodeEnv: process.env.NODE_ENV,
  });
  await db.execute(sql`DROP SCHEMA public CASCADE`);
  await db.execute(sql`DROP SCHEMA IF EXISTS drizzle CASCADE`);
  await db.execute(sql`CREATE SCHEMA public`);
  await migrate(db, { migrationsFolder: "./db/migrations" });
  await seed();
  console.log("Local database reset and reseeded.");
}

void main();
