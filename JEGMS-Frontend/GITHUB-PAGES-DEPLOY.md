# Deploy JEGMS to GitHub Pages

This project is configured for the repository `jubaland-system` and the URL:
https://mohazcoz07028841-boop.github.io/jubaland-system/

1. Keep all project files in the repository root, including `package.json`, `src/`, `index.html`, `vite.config.ts`, and `.github/workflows/deploy.yml`.
2. Commit and push the files to the `main` branch.
3. On GitHub, open the repository Settings > Pages.
4. Under Build and deployment, set Source to **GitHub Actions**.
5. Open the Actions tab and wait for **Deploy JEGMS to GitHub Pages** to complete successfully.
6. Visit the Pages URL above. It can take a few minutes after the workflow completes.

For local testing, run `npm install` then `npm run dev`.
