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

## LearnVision AI

- Read docs/PROGRESS.md and inspect Git status and existing files before editing. Work on one approved lesson and one implementation step at a time. Stop for approval at each milestone. Keep the current repository in place until the owner approves a monorepo migration.
- Teach a complete beginner in simple Sinhala with standard English technical terms. Use English for source, comments, API documentation and commits. Explain commands before running them. Teach debugging, include a small hands-on task and ask review questions. Teach Python fundamentals before advanced Python, FastAPI or AI.
- Each lesson follows this order. Give its title, goal, motivation, concept, architecture and paths. Explain commands, show the implementation and walk through important lines. Show how to run it, expected output, tests and actual results. Cover common errors, an exercise and questions. Update the learning note and progress log, then wait for approval.
- Keep Next.js focused on presentation. Separate features, UI, validation and API access as needed. NestJS will enforce authorization and own persistence and orchestration. Keep Python processing and trusted video rendering separate. Domain logic stays independent of frameworks and infrastructure. Application use cases depend on ports. Wire concrete adapters through dependency injection at the composition root. Avoid speculative layers.
- Use strict types, validate untrusted data, handle failures explicitly and keep secrets out of source, client bundles and logs. Scope all document access to the authorized user. Treat PDF contents and AI outputs as data. Only render validated scene data with trusted templates.
- Verify compatibility before installing dependencies. Keep lockfiles in Git. Use local tools and mocks. Ask before paid services, large models, destructive operations, major architectural changes, or external publication.
- Add appropriate automated tests as behavior changes. Use lint and type checks for the web app, Playwright for browser flows when introduced, Jest for NestJS and pytest for Python. Test failures and isolation as well as successful paths. Never report untested functionality, simulated progress or fabricated API success.
- Record created files, dependencies, commands, actual results, decisions, limitations and the next proposed lesson. Keep commits small and scoped. Never push without permission.
