# Update Members and Updates

Make changes directly on GitHub. No software installation is needed.

## Update Members

1. Open [the Members file](https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io/blob/main/src/members.md).
2. Click the **pencil icon** to edit.
3. Replace `Member name to be added` and `Role and research interests to be added` with the person's details. Leave the surrounding HTML and the top `---` block unchanged.
4. Click **Commit changes**, select **Commit directly to main**, and confirm.

To add another member, paste this below an existing member and above `## Collaborators`. Replace the name and role:

```html
<div class="member">
  <div class="avatar" aria-label="Photo to be added"></div>
  <div>
    <h3>Member name</h3>
    <p>Role and research interests</p>
  </div>
</div>
```

**Optional photo:** Open [the images folder](https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io/tree/main/src/assets), choose **Add file → Upload files**, upload `member-name.jpg`, and commit. In the member's block, replace the entire `<div class="avatar" ...></div>` line with:

```html
<img class="avatar" src="{{ '/assets/member-name.jpg' | url }}" alt="Member name" style="object-fit:cover">
```

Use your actual image filename and member name. Without a photo, keep the empty circle.

## Add an Update

1. Open [the Updates folder](https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io/tree/main/src/news).
2. Choose **Add file → Create new file**.
3. Name the file `2026-12-02-your-title.md`, using your date and a unique short title.
4. Paste this example and change the date, title, summary, and announcement:

```markdown
---
title: "Your update title"
date: 2026-12-02
summary: "A short sentence about the update."
---

Write your announcement here.
```

5. Click **Commit changes**, select **Commit directly to main**, and confirm.

To edit an existing update, open its `.md` file in the same folder, click the pencil, edit, and commit. Leave `news.json` unchanged. Only commit updates when ready to publish; a future date does not delay publication.

**Optional image:** Upload a photo to [the images folder](https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io/tree/main/src/assets), then add this to the announcement using your filename:

```markdown
![Describe the photo]({{ "/assets/event.jpg" | url }})
```

After each commit, wait for the latest [Deploy lab website run](https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io/actions) to show a green check, then refresh [the website](https://lab-human-centered-ai.github.io/). Updates appear automatically on the Updates page; the homepage shows the latest three.
