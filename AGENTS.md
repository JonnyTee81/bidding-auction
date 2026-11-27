
# Auction House — Agent Instructions

## Project
Marketplace for used and surplus computing equipment.

## Product Context
- Product requirements: docs/PRODUCT.md
- Domain terminology: CONTEXT.md (when created)
- Architecture decisions: docs/adr/ (when created)

## Engineering Principles
- Prioritize a functional MVP and iterative delivery.
- Preserve server-authoritative auction rules.
- Treat bid acceptance and auction closing as
  concurrency-sensitive operations.
- Enforce authorization on server-side operations.
- Keep payment processing and webhook handling idempotent.
- Never expose payment secrets.

## Development Workflow
- Implement approved work autonomously.
- Use Git for meaningful, reviewable changes.
- Keep project documentation aligned with approved decisions.
- Update this file when durable development conventions change.
- Avoid unnecessary abstractions and documentation.

## Development Commands
Add verified commands after project scaffolding.

## Testing
- Test critical bidding and auction workflows.
- Use Playwright for browser-based functional testing.
- Verify UI changes in a running application.
- Report testing results and remaining risks.

## Deployment
- Preview deployments are allowed when configured.
- Production deployment requires explicit approval.
