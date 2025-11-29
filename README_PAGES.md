GitHub Pages deployment for "Plataformas web"
===========================================

How this repo publishes the static site

- The site files live in this folder (Plataformas web/).
- A GitHub Actions workflow (.github/workflows/pages.yml) uploads the contents of this folder and deploys them to GitHub Pages automatically whenever you push to `main` or `master`.

Quick steps to publish to GitHub Pages

1. Commit & push your changes to GitHub (branch `main` or `master`):

   git add .
   git commit -m "Update site"
   git push origin main

2. Open your repository on GitHub, go to Settings → Pages (or use the new Pages UI). Confirm Pages is enabled; the action will deploy the contents.

Notes
- If you prefer GitHub Pages to serve from a different branch or path, update the workflow or Pages settings.
- The repository contains a `.nojekyll` file to avoid Jekyll processing issues.
