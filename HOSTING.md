# Host the lab website on GitHub Pages

The website is hosted at https://lab-human-centered-ai.github.io/.

The repository is https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io.
Its name matches the organization’s default Pages domain, so the site is served at the root with no repository path.

## Deploy updates

1. Commit and push changes to `main`.
2. Open **Actions → Deploy lab website** and wait for the build and deploy jobs to succeed.
3. Visit https://lab-human-centered-ai.github.io/.

Under **Settings → Pages → Build and deployment**, the source must be **GitHub Actions**. It is already enabled. To redeploy without a commit, open the workflow and choose **Run workflow** on `main`.

The workflow detects the `.github.io` repository name and sets `PATH_PREFIX=/`. No custom domain or DNS changes are needed.

## Local preview

From the checkout, run `pnpm install --frozen-lockfile`, then `pnpm start`. Keep that terminal running and open the URL it prints. Localhost only works while its server is running.

## Repository rename

The local checkout folder may still be named `human-centered-ai-lab`. Its Git remote now points to the renamed repository. Other contributors can update their checkout with:

```sh
git remote set-url origin https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io.git
```

## Official reference

https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
