# Host the lab website on GitHub Pages

## Enable hosting for the requested repository

1. Open https://github.com/Lab-Human-centered-ai/human-centered-ai-lab/settings/pages as a repository administrator.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Open **Actions → Deploy lab website → Run workflow**, choose `main`, and run it. Future commits to `main` deploy automatically.
4. Wait for the build and deploy jobs to turn green. The deployment provides the live URL.

Expected address for this repository:

https://lab-human-centered-ai.github.io/human-centered-ai-lab/

The workflow automatically sets the path prefix for project repositories, so navigation and images work at this address. If Actions is disabled, enable it in the repository settings. GitHub Free requires a public repository for Pages; private-repository Pages availability depends on your plan. If the first push workflow fails before Pages is enabled, rerun it after step 2.

## About the requested human-centered-ai-lab.github.io address

GitHub's default domain is based on the account or organization that owns the repository. Merely naming a repository `human-centered-ai-lab` does not give it `human-centered-ai-lab.github.io`.

For exactly `https://human-centered-ai-lab.github.io/`, you need an account or organization named `human-centered-ai-lab` and a repository under that owner named `human-centered-ai-lab.github.io`. Availability and ownership of that account must be established separately. Copy or transfer the website there, enable Pages with GitHub Actions, and run the workflow. The workflow detects `.github.io` repository names and builds at `/` automatically.

Alternatively, retain the current organization and use an organization homepage repository named `lab-human-centered-ai.github.io`, giving `https://lab-human-centered-ai.github.io/`. The supplied site has been prepared for the requested existing repository; no organization or repository has been renamed.

Do not put another organization's `github.io` address in the custom domain field. If you later obtain a custom domain, configure DNS using GitHub's instructions and adjust the workflow's `PATH_PREFIX` to `/`.

## Official references

- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://www.11ty.dev/docs/languages/markdown/
