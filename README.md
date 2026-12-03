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

### Cloudflare Workers deployment

The storefront is configured as a Cloudflare Worker with the OpenNext adapter. To connect it through Cloudflare Workers Builds:

1. In **Workers & Pages**, open the `solarexenergy-shop` Worker and connect this GitHub repository. Select `main` as the production branch.
2. In **Settings > Build**, set the root directory to the repository root (leave it at its default). Set the build command to `npm run build --workspace @solarex/store` and the deploy command to `npm run deploy --workspace @solarex/store`. Keep the dependency install command at its default so the root `package-lock.json` is used.
3. Keep the Worker configuration in `apps/store/wrangler.jsonc`; the workspace deploy command runs from that app directory. The root `.nvmrc` and `packageManager` setting pin Node.js and npm for Workers Builds.
4. After the first successful deployment, add `shop.solarexenergy.com` under the Worker’s **Settings > Domains & Routes > Add > Custom Domain**. Cloudflare will configure the required DNS record for a zone managed by the same Cloudflare account.

The NestJS API is not part of this Worker deployment and must remain on a Node.js host. If/when the storefront calls it, configure the API origin and CORS allowlist for `https://shop.solarexenergy.com`; do not put API secrets in the storefront or in build variables.

For a local build and publish from the repository root, run `npm ci`, `npm run build --workspace @solarex/store`, then `npm run deploy --workspace @solarex/store`. The deploy command requires Cloudflare authentication. To deploy from CI, use Workers Builds so Cloudflare manages its deployment token.

### API and data services

The API is a separate Node.js deployment. Provision PostgreSQL, Redis, R2, mail, and backups for the services that need them, and apply Prisma migrations from a controlled release job rather than app startup. Store database, session, storage, mail, payment, and webhook credentials only in the API host's secret manager. When API hosting is ready, add DNS only for the store/API subdomains and verify TLS and payment callbacks before enabling production credentials.

The Cloudflare account, Git connection, custom domain, and API hosting credentials must be configured in their respective dashboards; they are not stored in this repository. Never alter existing main-site records as part of this work.

## Business data required before launch

Product prices, stock, brands/models, technical specifications, warranties, datasheets, business contact details, shipping/returns rules, privacy/terms text, and payment provider credentials must come from the business owner or verified source records. The application must not seed invented product details or promise certifications.
