# Solarex Energy Shop

Storefront and commerce platform for `shop.solarexenergy.com`.

## Phase 1: architecture and deployment plan

The supplied reference (`https://solarexenergy.netlify.app/`) could not be opened by the available web inspection tool. No reference assets have been copied. A browser inspection can be retried if the site is available; until then, the design should use original, properly licensed solar imagery and avoid unverified product claims.

### Architecture

- **Storefront:** Next.js App Router + TypeScript + Tailwind; deploy to Cloudflare Workers using OpenNext. Use server rendering for product/category/SEO pages, and keep browser code limited to interactive cart and filters.
- **Commerce API:** NestJS modular monolith, deployed separately to a managed Node.js host. Modules: catalog, customers/sessions, cart/checkout, orders, payment adapters, quotes/inquiries, admin, content/SEO, audit.
- **Data:** PostgreSQL via Prisma. Redis/BullMQ for rate limits and asynchronous email/order work. Cloudflare R2 for product media and datasheets, with validated upload flows.
- **Security:** Server-managed, HttpOnly/Secure/SameSite session cookies; Argon2id; server-side role checks; DTO validation; rate limiting; allowlisted CORS; CSP and security headers; audit records; signed, idempotent payment webhook processing. Never accept client-reported payment success or store card data.
- **Payments:** Adapter interface allows manual confirmation first and provider adapters (for example Safepay, PayFast, JazzCash) after merchant eligibility, credentials, callback specifications, and sandbox access are confirmed. Provider claims and webhook signatures must be verified server-side.
- **Production routing:** `shop.solarexenergy.com` points only to the Cloudflare Pages/Workers frontend custom domain. API uses a separately hosted origin such as `api.shop.solarexenergy.com`, proxied through a Cloudflare Worker route or directly to the API host. Keep the existing apex/main-site DNS records untouched. Enable Cloudflare proxy, TLS Full (strict), WAF managed rules, rate limits, and caching only for public static/catalog responses; bypass cache for account, cart, checkout, admin, and API mutations.
- **Managed services:** Select PostgreSQL, Redis, and mail services with production backups/retention and region suitable for the business. Keep all credentials in deployment secrets, never in client bundles or Git.

### Deployment outline

1. Provision Cloudflare DNS, a Workers project configured with OpenNext, and attach `shop.solarexenergy.com` as its custom domain. From the repository root, build and deploy the storefront with `npm run build --workspace @solarex/store` and `npm run deploy --workspace @solarex/store`. The OpenNext build command runs the Next.js build with the standalone output settings required by the adapter.
2. Deploy NestJS to a managed Node.js service and expose it as `api.shop.solarexenergy.com`; configure health checks and TLS. Set `FRONTEND_ORIGIN=https://shop.solarexenergy.com` and an exact CORS allowlist.
3. Provision PostgreSQL, Redis, R2, mail, and backups. Apply Prisma migrations from a controlled release job, not from every app startup.
4. Store `DATABASE_URL`, `REDIS_URL`, session secrets, R2 credentials, mail credentials, payment keys, and webhook secrets only in the API host's secret manager. Store only public API origin and other non-secret public settings in the storefront environment.
5. Add DNS only for the store/API subdomains, verify TLS and webhook callback URLs in each provider sandbox, then switch payment credentials after end-to-end verification.

Exact DNS target values, provider commands, and environment names depend on the chosen Cloudflare and API host projects, which do not exist in this repository yet. This repository has no deployment credentials or DNS access, so deployment cannot be performed from the current workspace. Never alter existing main-site records as part of this work.

## Business data required before launch

Product prices, stock, brands/models, technical specifications, warranties, datasheets, business contact details, shipping/returns rules, privacy/terms text, and payment provider credentials must come from the business owner or verified source records. The application must not seed invented product details or promise certifications.
