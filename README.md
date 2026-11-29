# bidding-auction
# Auction House

Marketplace for used and surplus computing equipment.

## Development

Install dependencies, start PostgreSQL, apply the schema, seed local data, and start the application:

```bash
npm install
npm run db:up
npm run db:migrate
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The public catalog and detail route read seeded data; auction state, authentication, and payments remain deferred.

Run checks with:

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

The UI follows the Premium Minimalist direction in `docs/DESIGN.md`. The `prototypes/` directory remains review tooling and is not used by the production app.

When `DATABASE_URL` is not configured, local development and Vercel Preview use the deterministic bundled seed catalog so the public browsing experience remains available. Production continues to require an explicitly configured database.

## Local database

The local database runs in Docker Compose with PostgreSQL 16. `DATABASE_URL` defaults to the Compose credentials shown in `.env.example`; copy that file to `.env.local` only if you need to override it.

```bash
docker compose up -d postgres
npm run db:migrate
npm run db:seed
```

To safely recreate the local schema and deterministic sample data, run the reset only against the local Compose database with an explicit opt-in:

```bash
ALLOW_LOCAL_DB_RESET=true npm run db:reset
```

The command fails closed unless the opt-in is present and `DATABASE_URL` points to PostgreSQL on `localhost`, `127.0.0.1`, or `[::1]`, using the `auction_house` database and the default local port. It rejects production, hosted, alternate, query-parameterized, and malformed targets. It never logs the connection URL. `npm run test:db` verifies the seeded active and closed auction queries against the local database.
