# FDE portal publishing rules

- Keep customer-facing content in `app/locales/`, `app/lib/*.data.ts`, and `server/assets/content/`. Put design decisions, developer notes, and reminders in source comments or `docs/`.
- Treat every file in `public/` as directly accessible. Keep `docs/`, Markdown notes, `design-qa.md`, local workspace metadata, and previews out of it.
- Keep monetary quotes and product price fields out of public HTML, structured data, scripts, and payloads. Customer-facing FAQ explanations about differences across sellers can remain.
- Production HTML permits only Vue's required SSR markers `<!--[-->`, `<!--]-->`, and `<!---->`. Disable public source maps and development tools in production. Remove `console.log` and `console.debug` from production output.
- Run `pnpm ci:verify` before committing or pushing. Fix build and leakage findings first. Maintain the denylist in `scripts/check-public-leak.mjs`. For a false positive, exempt only the exact technical token and context.

## Visual system (owner-approved 2026-11-23)

- Page canvas: white (`--fdg-color-white`) for stockists, city, store and wholesale pages; panels and the footer use `--fdg-color-paper`. Do not mix the cream `--color-bg` into these pages.
- Brand red (`--color-brand`) is reserved for: the homepage hero buttons, the mobile action bar, Shopee/Lazada purchase buttons and the wholesale page's primary enquiry button.
- Every other primary action (find a store, open maps, footer, contact, FAQ, about, chat) uses olive `--fdg-color-olive`, hover `--fdg-color-olive-deep`. Secondary actions use the neutral outline: `rgba(16, 21, 17, .16)` border with ink text.
- Do not reserve page gutters for the floating WhatsApp button; keep containers centred and add bottom padding instead.
- Do not swap these colours site-wide without an explicit owner or Claude design review.
