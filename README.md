# Shrinivas Pampatwar — AI Engineer Portfolio

A modern, responsive static portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** in a **Royal Purple (`#8957E5`) + Midnight Black (`#090811`)** aesthetic.

## Updating Placeholders Before Publishing

1. **Email Address**: Update `email` and set `emailIsPlaceholder: false` in `src/data/portfolio.ts`.
2. **Resume PDF**: Replace `public/Shrinivas_Pampatwar_Resume.pdf` with your final resume PDF (keep the same filename or update `resumeFilename` in `src/data/portfolio.ts`).
3. **Experience Dates & Status**: Update `EXPERIENCE_ITEMS` in `src/data/portfolio.ts` once your Yanisa internship timeline is finalized.
4. **Project Links**: Add repository or deployment URLs to `FEATURED_PROJECTS` in `src/data/portfolio.ts` as they become public.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Publishing to GitHub Pages

### Option A: Automated GitHub Actions (Recommended)

A workflow is included at `.github/workflows/deploy.yml`.

1. Push this repository to GitHub (e.g., `https://github.com/Shree0106/Portfolio`).
2. In your GitHub repository, go to **Settings -> Pages**.
3. Under **Build and deployment -> Source**, select **GitHub Actions**.
4. Push to `main`. The workflow automatically sets `VITE_BASE_PATH` to `/<repo-name>/` (or `/` if the repo is `<username>.github.io`) and deploys `dist/`.

### Option B: Manual Build for Repository Subpath

If deploying manually to `https://<username>.github.io/<repo-name>/`:

```bash
VITE_BASE_PATH=/<repo-name>/ npm run build
```

Upload the contents of `dist/` to your `gh-pages` branch or Pages hosting target.
