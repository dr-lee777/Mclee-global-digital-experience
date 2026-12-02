# McLee Global Experience Engine

Isolated Next.js foundation for McLee Global.

## Stack
- Next.js + React + TypeScript
- Tailwind CSS, Motion for React, Lucide
- Three.js / React Three Fiber dependencies for purposeful future 3D
- Cloudflare Workers through OpenNext

## Local development
Requires Node.js 20+.
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Cloudflare staging
1. Create a GitHub repository named `mclee-global-experience-engine`.
2. Upload this project.
3. Authenticate Wrangler against the intended Cloudflare account.
4. Run `npm install`, then `npm run preview`.
5. Verify the preview, then run `npm run deploy`.

This deploys a separate Worker named `mclee-global-experience-engine-staging`.
No existing production domain, Worker, database or secret is configured.

## Safety
- Do not attach existing McLee domains until staging passes review and the user approves.
- Do not bind production databases or secrets during initial deployment.
- Audit existing applications individually before migration.
- Never commit production secrets.

## Next milestones
1. Establish shared design tokens and reusable components.
2. Add authenticated app shell and navigation.
3. Audit the existing Readers development database before any reuse.
4. Build product-specific experiences on the shared foundation.
