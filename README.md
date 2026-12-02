# Muzekit Next.js Image Editor

Add a white-label image and video editor to your Next.js app. Your users design from your templates inside your product, then download PNG, PDF or MP4. App Router, one Route Handler, one Client Component.

**[Try the live demo](https://muzekit.com/demo?utm_source=github&utm_medium=starter&utm_campaign=muzekit-nextjs-image-editor)**

<p>
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FMuzekit-HQ%2Fmuzekit-nextjs-image-editor&amp;env=MUZEKIT_SECRET_KEY&amp;envDescription=Your+Muzekit+secret+key+%28mk_live_%E2%80%A6+for+a+public+address%29&amp;envLink=https%3A%2F%2Fmuzekit.com%2Fdocs%2Fapi-keys&amp;project-name=muzekit-nextjs-image-editor&amp;repository-name=muzekit-nextjs-image-editor"><img src="https://vercel.com/button" alt="Deploy with Vercel" height="32"></a>
  <a href="https://render.com/deploy?repo=https://github.com/Muzekit-HQ/muzekit-nextjs-image-editor"><img src=".github/images/deploy-to-render.svg" alt="Deploy to Render" height="32"></a>
</p>

![The Muzekit editor inside a Next.js app](.github/images/editor.webp)

This starter is a Next.js App Router app with the [Muzekit](https://muzekit.com) editor at `/editor`. A Route Handler opens a session for the signed-in user on the server, and a Client Component mounts the editor in the browser. No extra packages: `next`, `react` and `react-dom`. Copy it, or copy its Muzekit files into your own app. Read the [docs](https://muzekit.com/docs/examples/nextjs) or browse [all starters](https://github.com/Muzekit-HQ/muzekit-starters).

## What your users get

- **Design:** text with every Google font, images, shapes, pages and layers, with undo, snapping and shortcuts.
- **Video:** a timeline, animations, voiceover and auto captions, saved as MP4.
- **Templates:** start from yours; mark fields to fill and lock the layers that must not move.
- **Brand kits:** your logos, colors and fonts in every design.
- **Downloads:** PNG, JPG, WEBP, AVIF, PDF, MP4, WEBM, GIF and MOV.
- **Your brand:** your colors, fonts, labels and language, on your own domain if you like.

## Quick start

You need Node.js 20.12 or newer and a Muzekit editor ([sign up](https://muzekit.com/signup)).

**1. Copy the starter**

```bash
npx degit Muzekit-HQ/muzekit-nextjs-image-editor my-editor
cd my-editor
npm install
```

**2. Add your Test key**

Copy your Test key (`mk_test_…`) from **API keys** in the dashboard, then:

```bash
cp .env.example .env.local
# then paste the key after MUZEKIT_SECRET_KEY= in .env.local
```

![API keys in the Muzekit dashboard](.github/images/api-keys.webp)

**3. Run it**

```bash
npm run dev
```

Open http://localhost:3000. The editor loads for a demo user, and the session shows on your dashboard's Home. Test keys are free on `localhost` and `127.0.0.1`.

## Let your coding agent do it

Paste this into Claude Code, Cursor or Codex to start from this repo:

```text
Clone https://github.com/Muzekit-HQ/muzekit-nextjs-image-editor into ./my-editor, run npm install and read AGENTS.md.
Then ask me to paste my Muzekit Test key into .env.local myself (never ask me for it in chat).
Run npm run dev and open http://localhost:3000.
```

Or to add the editor to the Next.js app you already have:

```text
Add the Muzekit editor to this Next.js app the way https://github.com/Muzekit-HQ/muzekit-nextjs-image-editor does it:
a Route Handler at app/api/muzekit-session/route.js that opens a session for the signed-in user
with MUZEKIT_SECRET_KEY, and a "use client" component that mounts the editor with the Muzekit SDK.
Get the user from our auth library. Never put the key in a NEXT_PUBLIC_ variable or a Client Component.
```

With the [Muzekit MCP server](https://muzekit.com/docs/mcp) connected, your agent reads your repo and writes the same files for your stack.

## How it works

![How it works: 1. the page posts to /api/muzekit-session on your server; 2. your server calls POST /v1/sessions with your secret key and your user's id; 3. Muzekit returns a short-lived client_secret; 4. your server passes it to the page; 5. Muzekit.mount() opens the editor for your user.](.github/images/how-it-works.webp)

Server Components can't touch `window`, which is why the editor lives in its own file that starts with `"use client"` and loads the SDK in `useEffect`. The Route Handler at `app/api/muzekit-session/route.js` runs only on the server. Get the signed-in user there from your auth library: `auth()` from Auth.js, `currentUser()` from Clerk, or `supabase.auth.getUser()`.

| File | What it does |
|---|---|
| [`app/api/muzekit-session/route.js`](app/api/muzekit-session/route.js) | The Route Handler that opens a session for the signed-in user with your secret key (from the setup guide). |
| [`lib/current-user.js`](lib/current-user.js) | `getCurrentUser()`: a stand-in signed-in user. Swap in your auth library. |
| [`components/muzekit-editor.jsx`](components/muzekit-editor.jsx) | The Client Component that loads the SDK and mounts the editor (from the setup guide). |
| [`app/editor/page.jsx`](app/editor/page.jsx) | The editor page (from the setup guide). |
| [`app/editor/layout.jsx`](app/editor/layout.jsx) | The editor page's header, as a nested layout around the page. |
| [`app/layout.jsx`](app/layout.jsx) | Your app around every page: a rail of icons, and the page beside it. |
| [`instrumentation.js`](instrumentation.js) | Warns once at start when the secret key is missing. |

The Client Component, `components/muzekit-editor.jsx`:

```jsx
"use client";

import { useEffect, useRef } from "react";

const SDK = "https://editor.muzekit.com/sdk/v1.js";

function loadSdk() {
  if (window.Muzekit) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SDK;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

export default function MuzekitEditor() {
  const ref = useRef(null);
  useEffect(() => {
    let editor;
    let gone = false;
    loadSdk().then(() => {
      if (gone) return;
      editor = window.Muzekit.mount(ref.current, {
      fetchClientSecret: () =>
        fetch("/api/muzekit-session", { method: "POST" })
          .then((r) => r.json())
          .then((s) => s.client_secret),
      on: {
        ready: () => console.log("Muzekit editor ready"),
        save: (e) => console.log("Saved", e.template, e.revision),
        error: (e) => console.error("Muzekit", e.code, e.message),
      },
    });
    });
    return () => {
      gone = true;
      editor?.destroy();
    };
  }, []);
  return <div ref={ref} style={{ height: "100%" }} />;
}
```

## Where each file runs

| File | Runs on | Why |
|---|---|---|
| `app/api/muzekit-session/route.js` | Server | It holds your secret key. `fetch` and an env variable are all it uses, so the Node.js and Edge runtimes both work. |
| `lib/current-user.js` | Server | Your auth library reads the request's cookies here. |
| `app/editor/page.jsx` | Server | A Server Component that renders the editor component. |
| `components/muzekit-editor.jsx` | Browser | It starts with `"use client"`: it needs `window` and loads the SDK in `useEffect`. |

The editor is a client island in an otherwise server-rendered page, so the rest of your page, header included, stays a Server Component.

## Route Handler or Server Action

A Server Action that returns the client secret works with `fetchClientSecret` too. The Route Handler is the simpler fit: the SDK calls it again whenever the editor's frame reloads, and it needs no form or action ID. Keep it out of any static cache: it reads the signed-in user on every request, which makes it dynamic already.

## Use your own sign-in

The starter signs everyone in as one demo user, in `lib/current-user.js`:

```js
export async function getCurrentUser() {
  return { id: "demo-user", name: "Demo User", email: "demo@example.com" };
}
```

Replace the body with your auth library: `(await auth())?.user` with Auth.js, `await currentUser()` with Clerk, or the user from `supabase.auth.getUser()`. Return `null` when nobody is signed in; the route answers 401. Send your own stable id for each person: their designs and uploads follow that id across sessions.

## Make it yours

Set the editor's colors, fonts, corners, labels and language under **Customize** in the dashboard, and turn off the parts your users don't need. This starter's page follows the device's light or dark mode; set **Customize, Look, Theme** to System and the editor follows it too. Per session you can also open one template, start in fill mode (`mode: "fill"`, only the fields you marked) or view mode. See [editor modes](https://muzekit.com/docs/editor-modes).

![Customize the editor's look in the Muzekit dashboard](.github/images/customize-look.webp)

## Get the files

The SDK's `save` event gives you the design's `template` id. Store it against your user, then render it from your server in any format:

```js
const res = await fetch("https://api.muzekit.com/v1/renders", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.MUZEKIT_SECRET_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ template: "tpl_…", format: "png" }),
});
const render = await res.json();
```

Or turn on **Render on save** under **Webhooks** and get the files each time a user saves. See [renders](https://muzekit.com/docs/api-reference/renders-create) and [webhooks](https://muzekit.com/docs/webhooks).

## Deploy

<p>
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FMuzekit-HQ%2Fmuzekit-nextjs-image-editor&amp;env=MUZEKIT_SECRET_KEY&amp;envDescription=Your+Muzekit+secret+key+%28mk_live_%E2%80%A6+for+a+public+address%29&amp;envLink=https%3A%2F%2Fmuzekit.com%2Fdocs%2Fapi-keys&amp;project-name=muzekit-nextjs-image-editor&amp;repository-name=muzekit-nextjs-image-editor"><img src="https://vercel.com/button" alt="Deploy with Vercel" height="32"></a>
  <a href="https://render.com/deploy?repo=https://github.com/Muzekit-HQ/muzekit-nextjs-image-editor"><img src=".github/images/deploy-to-render.svg" alt="Deploy to Render" height="32"></a>
</p>

A deployed app needs a **Live key** (`mk_live_…`) and its address (like `https://app.example.com`) under **Live domains** on the dashboard's **Custom Domains** page. Test keys open the editor on localhost and on the staging addresses you list under **Test domains**. Set `MUZEKIT_SECRET_KEY` in your host's environment variables, never in the code.

On Vercel, add `MUZEKIT_SECRET_KEY` under Settings, Environment Variables: your Test key for Preview, your Live key for Production. Add your preview domain (like `your-app-git-main.vercel.app`) to Test's allowed domains and your production domain to Live's.

## Common problems

**window is not defined.** The editor component was imported without `"use client"` as its first line. Keep the directive at the top of `components/muzekit-editor.jsx`.

**The key is undefined in the route.** Next.js reads `.env.local` when `next dev` starts, so restart it after adding the key. Never prefix it with `NEXT_PUBLIC_`: that ships it to the browser.

**The editor mounts twice in development.** React Strict Mode runs effects twice in dev. The cleanup calls `editor.destroy()`, so only one editor stays; production mounts once.

## More starters

- [React Image Editor](https://github.com/Muzekit-HQ/muzekit-react-image-editor)
- [JavaScript Image Editor](https://github.com/Muzekit-HQ/muzekit-javascript-image-editor)
- [Angular Image Editor](https://github.com/Muzekit-HQ/muzekit-angular-image-editor)
- [React Video Editor](https://github.com/Muzekit-HQ/muzekit-react-video-editor)
- [Every Muzekit starter](https://github.com/Muzekit-HQ/muzekit-starters): Vue, Laravel, Rails, Django, Go and more.
- [Framework guides](https://muzekit.com/docs/examples) in the Muzekit docs.

## License

MIT. The starter code is yours to copy and change. The editor itself runs on [Muzekit](https://muzekit.com) and needs a Muzekit account.
