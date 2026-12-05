# Centennial Hills Homes — Agent Instructions

## Project Overview
Hyperlocal buyer-angle site for Centennial Hills, Las Vegas (`centennialhillshomesforsale.com`). Repo: `centennialshillshomes.com`. Agent: Dr. Jan Duffy (never “Janet”), BHHS Nevada Properties, license S.0197614.LLC. CTA phone: **(702) 903-1952**. Office NAP: 1490 Center Crossing Rd, Las Vegas, NV **89144** (office ZIP; not a Centennial Hills ZIP).

## Stack (trust `package.json`)
- **Next.js 15.5 App Router** + TypeScript + Tailwind
- Deploy: push to `main` (Vercel project `prj_TLwp1GexGoCXJHUhc0HdMk4WyOrM` owns the custom domain)
- Ignore legacy Qwik tree under `src/` (not routed). Prefer `app/`, `components/`, `lib/`, `public/`.

## Vercel / Git binding (hard rule)
- **Never create a new Vercel project** for this domain. The live sites are `centennialhillshomesforsale.com` / `www…` on project **`centennialshillshomes.com`** (`prj_TLwp1GexGoCXJHUhc0HdMk4WyOrM`), GitHub repo **`LetMeHelpYouREALTY/centennialshillshomes.com`**.
- Repo name ≠ public domain (typo in repo/project name is intentional legacy). Resolve by **custom domain on Vercel**, not by matching the GitHub repo slug.
- Sibling repo `centennialhillshomesforsale.com` is **not** production. Do not open hyperlocal/env PRs there; do not link a second Vercel project to it.
- Env vars (`NEXT_PUBLIC_HYPERLOCAL_*`, etc.) go on `prj_TLwp1Gex…` only. CTA phone stays **(702) 903-1952**.
- Before any `create_project` / `create_git_project` / `vercel link`: `list_projects` + `get_project` and confirm domains. If a domain already maps to a project, improve that project.

## Geography
- Primary Centennial Hills ZIPs: **89131, 89143, 89149** (`siteConfig.zipCodes`)
- Nearby corridor ZIP pages (`/zip-89135|89138|89144-homes-for-sale`) are Summerlin / west-corridor pages — do not label them as Centennial Hills core
- Do not invent prices, sales counts, ratings, or “500+” style claims without a dated public source

## Calendly → FUB
- Use `lib/calendly.ts` (`calendlyUrl`) for every new booking link — it sets `utm_source=centennialhillshomesforsale.com`.
- **`utm_source` is the site's domain, not the repo name.** The `calendly-fub-worker` sets the FUB lead source to `Calendly - <utm_source>` with no repo-to-domain map, so the repo name would label leads with `centennialshillshomes.com`, which has no DNS.
- Plain links preferred (no Calendly script/embed on CSP-sensitive placements).
- Buyer event: `buyer-consultation-30-min`. Seller: `listing-consultation`.
- Homepage: `CtaBanner` + `BuyerConsultStrip` after MLS (`home-after-listings`).

## `public/llms.txt`
- Served as static `text/plain` at `/llms.txt` (no middleware rewrite)
- After any redirect or route rename, update the URL list and curl each URL for HTTP 200
- No unsourced prices, counts, or ZIP dumps in the summary

## Local build
- `pnpm run type-check` is the default local gate
- Full `next build` needs env (at least a placeholder `OPENAI_API_KEY`) for `/api/generate-property-description`; trust the Vercel production build for deploy verification
- Do not run `vercel --prod` from agents; push `main` and verify the Vercel production deployment for that SHA

## Weekly ship habits
- CHANGE NO PHONE NUMBERS; leave `(702) 555-0123` placeholders in unused `src/` / docs for Janet
- Do not merge/close open PRs unless asked; keep hunks minimal around draft #15 (Calendly intent)
- Fair Housing: no “family / safe / good schools / luxury / exclusive / established” as selling points in new copy
