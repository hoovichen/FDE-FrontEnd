# FDE portal publishing rules

- Keep customer-facing content in `app/locales/`, `app/lib/*.data.ts`, and `server/assets/content/`. Put design decisions, developer notes, and reminders in source comments or `docs/`.
- Treat every file in `public/` as directly accessible. Keep `docs/`, Markdown notes, `design-qa.md`, local workspace metadata, and previews out of it.
- Keep monetary quotes and product price fields out of public HTML, structured data, scripts, and payloads. Customer-facing FAQ explanations about differences across sellers can remain.
- Production HTML permits only Vue's required SSR markers `<!--[-->`, `<!--]-->`, and `<!---->`. Disable public source maps and development tools in production. Remove `console.log` and `console.debug` from production output.
- Run `pnpm ci:verify` before committing or pushing. Fix build and leakage findings first. Maintain the denylist in `scripts/check-public-leak.mjs`. For a false positive, exempt only the exact technical token and context.
