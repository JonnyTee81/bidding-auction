import "dotenv/config";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db } from "../lib/db";

async function main() {
  await migrate(db, { migrationsFolder: "./db/migrations" });
  console.log("Database migrations applied.");
}

void main();
