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

Open [http://localhost:3000](http://localhost:3000). The initial shell includes a seeded public catalog and auction detail route; auction state, authentication, payments, and persistence are intentionally deferred.

Run checks with:

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

The UI follows the Premium Minimalist direction in `docs/DESIGN.md`. The `prototypes/` directory remains review tooling and is not used by the production app.

## Local database

The local database runs in Docker Compose with PostgreSQL 16. `DATABASE_URL` defaults to the Compose credentials shown in `.env.example`; copy that file to `.env.local` only if you need to override it.

```bash
docker compose up -d postgres
npm run db:migrate
npm run db:seed
```

To safely recreate the local schema and deterministic sample data, run `npm run db:reset`. This drops only the Compose database schema. `npm run test:db` verifies the seeded active and closed auction queries against the local database.
