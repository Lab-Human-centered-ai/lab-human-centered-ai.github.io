# How to update the lab website

This site uses Eleventy. Pages and news are written in Markdown; GitHub Actions builds and publishes the website after each change to `main`. You can make routine updates entirely in GitHub, without installing software.

## Add news

1. Open this repository on GitHub and go to `src/news`.
2. Choose **Add file → Create new file**.
3. Name it `2026-12-02-your-news-title.md` (use the actual publication date).
4. Paste the example below, replacing its date, title, summary, and text.
5. Choose **Commit changes** to save to `main`, or open and merge a pull request if branch protection requires it.
6. Wait for **Actions → Deploy lab website** to finish. Refresh the website. The Updates page lists every post, and the homepage shows the latest three.

```markdown
---
title: "Your news title"
date: 2026-12-02
summary: "One short sentence describing the news."
---

Write the announcement here. Use **bold text**, *italic text*, and
[descriptive links](https://example.com) when useful.

## Optional heading

More details can go here.
```

Use a unique filename. All posts in `src/news` publish immediately, including posts with future dates; keep drafts outside that folder. There are no fabricated news posts in the initial site.

## Add an image to a post

Upload your image to `src/assets` using **Add file → Upload files**. Use a short filename, for example `seminar.jpg`. In the Markdown post add:

```markdown
![Describe what the image shows]({{ "/assets/seminar.jpg" | url }})
```

Keep the `url` filter: it makes links work under the GitHub project subdirectory. Aim for images smaller than 1 MB. Use photos you have permission to publish.

## Edit a page

Open the relevant file, click the pencil icon, edit, and commit:

| Website section | File |
| --- | --- |
| About | `src/about.md` |
| Research | `src/research.md` |
| Members and collaborators | `src/members.md` |
| Contact | `src/contact.md` |
| Publications iframe and fallback | `src/publications.md` |
| Updates archive and gallery | `src/updates.njk` |
| Homepage | `src/index.njk` |
| Lab email and Scholar profile | `src/_data/site.json` |
| Colors and layout | `src/assets/style.css` |

Leave the opening `---` metadata block intact. Quote titles that contain colons. Existing research images and lab photos were extracted from the supplied writeup. The PDF contains a logo placeholder, so the site uses a text-based H/AI mark rather than an invented official logo.

## Add a member

In `src/members.md`, replace the placeholder name and role. Duplicate the member block for additional people. When a portrait is available, upload it and replace the empty avatar div with:

```html
<img class="avatar" src="{{ '/assets/member-name.jpg' | url }}" alt="Member name" style="object-fit:cover">
```

The principal investigator has a name but no verified portrait mapping, so their portrait is also a placeholder. Confirm names, roles, image identities, and lab location before replacing placeholders.

## Publications

Change `scholar` in `src/_data/site.json` to use another profile. The requested iframe is included, but Google Scholar may refuse third-party embedding or show an access challenge. The prominent direct link remains usable; no scraping, proxy, or manually maintained publication database is involved.

## Preview on your computer

Install Node.js 22 or later and pnpm 11.25.0, then from the repository folder:

```sh
pnpm install --frozen-lockfile
pnpm start
```

Open the local URL printed in the terminal. To create a production build:

```sh
pnpm build
```

Generated output goes into `_site` and is not committed. For a project-path preview, build with `PATH_PREFIX=/human-centered-ai-lab/ pnpm build` and serve the output under that directory path.

## Correct a mistake

Use the file's GitHub history to recover an earlier version, or revert the relevant commit. Committing the correction triggers a fresh deployment. If a deployment fails, open its Actions log, fix the reported error, and commit again. Never place passwords or private participant data in the site repository.
