import assert from "node:assert/strict";
import { test } from "node:test";
import { assertSafeLocalResetTarget } from "../lib/reset-safety";

const localUrl = "postgres://auction_house:auction_house@localhost:5432/auction_house";
const optedIn = { allowLocalDbReset: "true", nodeEnv: "development" };

test("reset refuses without explicit opt-in", () => {
  assert.throws(() => assertSafeLocalResetTarget(localUrl), /ALLOW_LOCAL_DB_RESET=true/);
});

test("reset refuses hosted, alternate, and ambiguous targets", () => {
  assert.throws(
    () => assertSafeLocalResetTarget("postgres://user:password@db.example.com:5432/auction_house", optedIn),
    /local Compose auction_house database/,
  );
  assert.throws(
    () => assertSafeLocalResetTarget("postgres://auction_house:auction_house@localhost:5432/other_db", optedIn),
    /local Compose auction_house database/,
  );
  assert.throws(
    () => assertSafeLocalResetTarget(`${localUrl}?sslmode=require`, optedIn),
    /local Compose auction_house database/,
  );
});

test("reset refuses in production even for the recognized local target", () => {
  assert.throws(
    () => assertSafeLocalResetTarget(localUrl, { allowLocalDbReset: "true", nodeEnv: "production" }),
    /production/,
  );
});

test("reset accepts only the explicitly opted-in local Compose target", () => {
  assert.doesNotThrow(() => assertSafeLocalResetTarget(localUrl, optedIn));
});
