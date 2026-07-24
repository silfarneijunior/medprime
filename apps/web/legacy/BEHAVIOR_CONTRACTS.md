# Mocha Behavior Contracts

Generated before pass 09 from the original Mocha Worker source. These are
minimum route-preservation contracts that the Hono-to-Next conversion must
satisfy before the import can be considered feature-preserving.

- GET /api/health -> apps/web/src/app/api/health/route.ts
  Evidence: `app.get('/api/health', (c) => {`
- POST /api/trabalhe-conosco -> apps/web/src/app/api/trabalhe-conosco/route.ts
  Evidence: `app.post('/api/trabalhe-conosco', async (c) => {`
- GET /api/curriculos/:filename -> apps/web/src/app/api/curriculos/[filename]/route.ts
  Evidence: `app.get('/api/curriculos/:filename', async (c) => {`
- POST /api/contato -> apps/web/src/app/api/contato/route.ts
  Evidence: `app.post('/api/contato', async (c) => {`
