This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open **http://localhost:3000** (or the port Next prints). The app redirects `/` → `/en` (default locale).

### Blank / white screen or weird errors after changing config

1. Stop the dev server (**Ctrl+C**).
2. Delete the build cache: `rm -rf .next` (PowerShell: `Remove-Item -Recurse -Force .next`).
3. Run `npm run dev` again.
4. Hard-refresh the browser: **Ctrl+Shift+R** (Windows) or clear site data for `localhost` in DevTools → Application → Storage.

Mixing **Turbopack** and non-Turbopack runs can corrupt `.next`; a clean `.next` fixes it.

### `ChunkLoadError`, `layout.js` SyntaxError, or paths mentioning another folder (e.g. Afya-Link)

That means the **browser is loading JavaScript from the wrong app** (another project’s `.next` cache) while the URL says `localhost:3000`.

1. **Stop every other Next dev server** (other terminals: Afya-Link, old worktrees, etc.). Only **one** `npm run dev` should run for this repo.
2. In **Chrome or Edge** (not only Cursor’s Simple Browser), open `http://localhost:3000` — or use **InPrivate/Incognito** so nothing is cached from another project.
3. In this project: delete `.next`, then `npm run dev` again.
4. If it persists: **Cursor → Simple Browser** can pin an old workspace. Close that tab; use a normal browser window, or **File → Open Folder** and confirm the terminal’s `cwd` is `...\chama` before `npm run dev`.

The **themeColor / viewport** warnings in the console often come from **whichever app’s** `layout.tsx` actually loaded — fix those in that project’s root `layout` using Next.js [`generateViewport`](https://nextjs.org/docs/app/api-reference/functions/generate-viewport), not `metadata`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
