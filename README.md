# Human-Centered AI Lab

Live website: https://lab-human-centered-ai.github.io/

A small, responsive Eleventy website for the Human-Centered AI Lab. Markdown content, no database, no frontend framework runtime, and automatic GitHub Pages deployment.

- [How to update content and add news](HOW_TO_UPDATE.md)
- [How to enable GitHub Pages and choose the address](HOSTING.md)

## Development

Node.js 22+ and pnpm 11.25.0:

```sh
pnpm install --frozen-lockfile
pnpm start
pnpm build
```

The six sections are About, Research, Members, Contact, Updates, and Publications. Content and selected images come from the supplied lab writeup; layout follows the wireframe with a darker teal, green, and blue palette. Missing details are explicitly marked. Publications opens the Google Scholar profile in a new tab. Google blocks iframe embedding; existing publications-page bookmarks redirect to the profile.
