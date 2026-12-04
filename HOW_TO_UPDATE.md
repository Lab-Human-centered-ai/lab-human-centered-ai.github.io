# Update Members and Updates

Make changes directly on GitHub. 

## Update Members

1. Open [the Members file](https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io/blob/main/src/members.md).
2. Click the **pencil icon** to edit.
3. Find the person's name and edit their role or biography. Leave the HTML tags and the top `---` block unchanged.
4. Click **Commit changes**, select **Commit directly to main**, and confirm.

To add someone, copy a complete `<article class="member member-profile">` block, ending at `</article>`, into **Current members**, **Previous members**, or **Collaborators**. Change the name, role, biography, and links. To move someone to Previous members, move their entire block under that heading.

**Photo:** Open [the member photos folder](https://github.com/Lab-Human-centered-ai/lab-human-centered-ai.github.io/tree/main/src/assets/members), choose **Add file → Upload files**, upload the photo, and commit. Update the filename in the person's `<img>` line. For example:

```html
<div class="member-photo">
  <img src="{{ '/assets/members/member-name.jpg' | url }}" alt="Member name" loading="lazy">
</div>
```

Without a photo, use an empty circle:

```html
<div class="member-photo member-photo-placeholder" role="img" aria-label="Photo to be added"></div>
```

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
