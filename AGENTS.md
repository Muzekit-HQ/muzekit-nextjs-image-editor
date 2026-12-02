# AGENTS.md

Next.js Image Editor starter for [Muzekit](https://muzekit.com), a white-label image and video editor embedded in an app.

## Run

- `npm install`, then `npm run dev` and open http://localhost:3000.
- The key: `MUZEKIT_SECRET_KEY` in `.env.local` (copy `.env.example`). The user pastes it themselves. Never ask for it in chat, print it, commit it or log it.
- `npm test` checks the session route with the Muzekit API stubbed; it needs no key.

## Rules

- The secret key stays on the server. Never in a `NEXT_PUBLIC_` variable, a Client Component, a URL or the repo.
- Test keys (`mk_test_…`) open the editor on http://localhost, 127.0.0.1 and private network addresses, and on domains listed under Test domains. A deployed app needs a Live key (`mk_live_…`) and its https origin under Live domains (dashboard, Custom Domains).
- `user.id` is the app's own stable id for the person. Designs and uploads follow it, so never send a random or per-session id.
- The editor fills its container: keep a real height on it.
- Billing, API keys and deleting an editor are done in the Muzekit dashboard only.

## Files

- `app/api/muzekit-session/route.js`: The Route Handler that opens a session for the signed-in user with your secret key (from the setup guide).
- `lib/current-user.js`: `getCurrentUser()`: a stand-in signed-in user. Swap in your auth library.
- `components/muzekit-editor.jsx`: The Client Component that loads the SDK and mounts the editor (from the setup guide).
- `app/editor/page.jsx`: The editor page (from the setup guide).
- `app/editor/layout.jsx`: The editor page's header, as a nested layout around the page.
- `app/layout.jsx`: Your app around every page: a rail of icons, and the page beside it.
- `instrumentation.js`: Warns once at start when the secret key is missing.
- `npm test` starts the built app with Muzekit's API stubbed and calls the route: run `npm run build` first.
- `app/page.jsx` redirects `/` to `/editor`.

## Setup guide notes

- Secret key: MUZEKIT_SECRET_KEY goes in .env.local (or your secret store) on the server only. Never in browser code, never committed.
- Every user.id is your own id for that person: their designs and uploads follow it across sessions.
- Send user.name and user.email only when you have them: Muzekit refuses null and "" with a 400.
- mode: "design" opens the full editor; "fill" opens a form over a template (send template: "<key or tpl_ id>" too).
- Give the container a real height: the editor fills it.

## Docs

- Framework guide: https://muzekit.com/docs/examples/nextjs
- Sessions: https://muzekit.com/docs/sessions
- Browser SDK: https://muzekit.com/docs/embed-sdk
- Editor modes: https://muzekit.com/docs/editor-modes
- API reference: https://muzekit.com/docs/api-reference
- Everything as text: https://muzekit.com/llms-full.txt

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
