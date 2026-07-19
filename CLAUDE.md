# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

A NestJS API that proxies two public, upstream APIs:

- `GET /random` → [bored-api.appbrewery.com/random](https://bored-api.appbrewery.com)
  (random activity suggestion). This replaced the original
  `boredapi.com`, which has gone offline permanently.
- `GET /chuck` → [api.chucknorris.io/jokes/random](https://api.chucknorris.io)
  (random Chuck Norris joke).

There is no database and no persisted state. Every route is a stateless
read-through GET proxy.

## Architecture / conventions

- One NestJS module per upstream API (`src/random`, `src/chuck`), each with
  a `*.controller.ts` (route → service call) and `*.service.ts` (the axios
  call to the upstream API). `src/app.*` is just the root welcome route.
- **Do not add DTOs, entities, or CRUD stubs** (create/findOne/update/
  remove). These modules were originally scaffolded with
  `nest generate resource`, which produces a full CRUD skeleton — that
  boilerplate was deliberately removed because it doesn't apply to a
  stateless single-GET proxy. If a new upstream API is added, follow the
  existing `random`/`chuck` pattern (controller + service only), not the
  Nest CLI's default resource generator.
- Every proxy route sets `Cache-Control: no-store` via `@Header(...)` (see
  `chuck.controller.ts` / `random.controller.ts`). These endpoints must
  return a different result on every call, so nothing (browser, CDN,
  intermediary cache) is allowed to reuse a previous response for the same
  URL. Any new proxy route must do the same.
- Service methods throw `HttpException` on upstream failure — using the
  upstream's status/body when available, `502 Bad Gateway` otherwise — so a
  broken upstream surfaces a real HTTP error instead of a malformed 200.
  Never swallow an axios error and return it as if it were a success.
- Controllers return plain data and let Nest serialize it; don't reach for
  `@Res()` / manual `res.status().json()` unless there's a concrete reason
  Nest's default response handling can't do it.

## Commands

```bash
npm run start:dev   # watch mode
npm run build        # nest build
npm run lint          # eslint --fix
npm run test           # unit tests (jest)
npm run test:e2e        # e2e tests
npm run test:cov         # coverage
```

## Environment

- `PORT` — port to listen on (default `3000`; the Docker image sets it to
  `80`).

## Docker

The `Dockerfile` runs `npm ci`, builds, installs `pm2` globally, and starts
via `npm run start:prod` (pm2 in cluster mode). If you change how the app
installs dependencies or builds, keep the Dockerfile's `npm ci` step in
sync — it was previously missing entirely, which meant the image could
never actually build.
