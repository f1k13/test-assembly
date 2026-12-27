<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project architecture rules

- Use Feature-Sliced Design (FSD) for application code. Keep feature-specific UI, API calls, constants, and helpers under the relevant `src/features/<feature>` slice.
- Do not put the entire page or feature implementation in one component. Split screens into small, focused components with one clear responsibility.
- Keep page files thin: compose feature components from `src/app/page.tsx` and keep business logic in the feature slice.
- Separate presentation components from feature orchestration, API integration, validation schemas, and formatting utilities.
- Prefer simple, small components and direct data flow. Avoid oversized components, prop hacks, and unnecessary abstractions.
- Do not add automated tests unless the user explicitly asks for them.
- Follow the full FSD layer hierarchy: `app` for routing/providers, `pages` for page composition when needed, `widgets` for large screen sections, `features` for user actions/use cases, `entities` for domain models, and `shared` for reusable UI and utilities.
- A screen-level composition component belongs in `src/widgets`, not in `src/features`. `features` must expose focused interactions and small presentational pieces.
- Keep `src/features/**/ui` components small. Split large panels, forms, result lists, headers, empty states, and actions into separate components instead of growing a single component.
- Use Tailwind utility classes for application styling. Do not add feature-specific class selectors or long custom style blocks to `globals.css`; keep global CSS limited to imports, tokens, resets, and theme variables.
- Use the existing shadcn/ui primitives and restyle them with Tailwind classes. Do not replace a shadcn Select with a native `<select>` when a custom dropdown is required.
- Avoid hydration mismatches in theme-aware UI. Browser-dependent theme state must render the same placeholder markup on the server and during the first client render, then update after mount.
