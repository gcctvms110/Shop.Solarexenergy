# Solarex Energy Shop

Storefront for `shop.solarexenergy.com`.

### Architecture

- **Storefront:** Next.js App Router + TypeScript + Tailwind; deploy to Cloudflare Workers using OpenNext. Use server rendering for product/category/SEO pages, and keep browser code limited to interactive cart and filters.
- **Production routing:** Attach `shop.solarexenergy.com` to the Cloudflare Worker. Keep existing apex/main-site DNS records untouched. Enable Cloudflare proxy, TLS Full (strict), and WAF managed rules.
- **Security:** Never place credentials or private tokens in browser code or commit them to Git.

### Cloudflare Workers deployment

The storefront is configured as a Cloudflare Worker with the OpenNext adapter. To connect it through Cloudflare Workers Builds:

1. In **Workers & Pages**, open the `shop-solarexenergy` Worker and connect this GitHub repository. Select `main` as the production branch.
2. In **Settings > Build**, keep the root directory at the repository root (`/`). Set the build command to `npm run build` and the deploy command to `npm run deploy:store`. Keep automatic dependency installation enabled so npm uses the root `package-lock.json`.
3. Keep the Worker configuration in `apps/store/wrangler.jsonc`. The root `.nvmrc` and `packageManager` setting pin Node.js and npm for Workers Builds. The root deploy script forwards deployment to the storefront workspace so Wrangler runs in the app directory.
4. After the first successful deployment, add `shop.solarexenergy.com` under the Worker’s **Settings > Domains & Routes > Add > Custom Domain**. Cloudflare will configure the required DNS record for a zone managed by the same Cloudflare account.

For a local build and publish from the repository root, run `npm ci`, `npm run build --workspace @solarex/store`, then `npm run deploy:store`. The deploy command requires Cloudflare authentication. To deploy from CI, use Workers Builds so Cloudflare manages its deployment token.

The Cloudflare account, Git connection, and custom domain must be configured in their respective dashboards; account credentials are not stored in this repository. Never alter existing main-site records as part of this work.

## Business data required before launch

Product prices, stock, brands/models, technical specifications, warranties, datasheets, business contact details, shipping/returns rules, and privacy/terms text must come from the business owner or verified source records. The application must not seed invented product details or promise certifications.
