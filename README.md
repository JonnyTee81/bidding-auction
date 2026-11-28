# bidding-auction
# Auction House

Marketplace for used and surplus computing equipment.

## Development

Install dependencies and start the local application:

```bash
npm install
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
