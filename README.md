# Ashish Pundir’s product notebook

A Next.js App Router portfolio with case studies for Kirkit and SetMeow.

## Run locally

Install Node.js 22 LTS or newer. From the project folder, run these commands in PowerShell.

```powershell
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are needed. In other shells, use `npm` in place of `npm.cmd`. If port `3000` is busy or intercepted on your network IP, run `npm.cmd run dev -- -p 3001`.

## Check and run a production build

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

Stop the development server first if you want to serve the production build on port 3000.

## Edit the portfolio

- Edit `components/portfolio.tsx` to update the email address or résumé path (`email` and `resume` are shared by the nav, connect links, mail link, and copy button).
- Edit `app/page.tsx` for the biography, project cards, skills, and education, and `app/products/[slug]/page.tsx` for the summary case-study pages.
- Edit the full typed case studies under `content/`. To add a product, register it in `content/products.ts` and add its artwork in `components/art.tsx`.
- Add publication-ready text, PDF, or link artifacts to the relevant chapter. Files in `public/` are publicly accessible.
- Replace `public/resume/ashish-pundir.pdf` to update the résumé.
