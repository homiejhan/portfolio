# Justin Han's Portfolio

A static, no-build portfolio site: plain HTML, CSS and JavaScript. It runs on GitHub Pages as-is, or straight from your disk.

The accent is a green-to-blue gradient (`--accent-grad` in `assets/css/styles.css`), with solid teal for small accent text. The background is a field of small green, blue and white particles drifting upward.

- **Dark theme** (default): a backdrop that fades from black at the top of the screen to white at the bottom. Cards are solid dark panels, and text outside them switches between light and dark as it crosses the middle. The gradient is `--backdrop` in `assets/css/styles.css`.
- **Light theme**: clean warm white with pill buttons.
- **Type**: one simple sans-serif, Figtree, for headings, body and labels.
  Visitors switch with the sun/moon button in the nav, and the choice is remembered.

The **Education**, **Experience** and **Additional Experiences** tabs, the **For School** and **Personal Software** projects, and the home page hold real content. The **Personal Embedded** tab is hidden for now with `hidden: true` in `pages.projects.tabs.embedded`, which takes it out of the tab bar, the menus, the project count and its address (`#/projects/embedded` falls back to For School). Delete that line to bring it back; the tab as it was, with its placeholder projects, is kept on the `embedded-projects-preview` branch. Its projects are still placeholder data, marked with `template: true`, which shows a yellow **Template** note; the same flag works on `pages.additional`, `home.about` and `site` (the footer's contact details). Delete that line when the content is real, or set it to a sentence of your own to change the note's wording.

## Preview it locally

Double-click `index.html`. That's it: no server or install needed.

Or serve it, which is closer to how GitHub Pages behaves:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing content

**Everything you write lives in [`content.js`](content.js).** Each section has comments that explain its fields. Leave a field out (or set it to `""`) and it simply isn't shown.

| Tab | Where in `content.js` | Fields |
| --- | --- | --- |
| Home / About | `home` | `badge`, `headline` (lines), `intro`, `ctas`, `about.paragraphs`, `about.facts`, `about.slideshows` (photos to the right of the facts and paragraphs), `about.sections` (cards underneath, each `{ title, paragraphs, slideshows }`) |
| Page headings | `pages` | `heading` and `intro` per tab, an optional `eyebrow` (small label above the heading) and `card` (the line under the tab's name on the home page); `pages.projects.tabs` holds the three tab labels and blurbs |
| Education | `education.schools`, `education.semesters` | summary card (`name`, `degree`, `minor`, `stats`, `summary`, `highlights`) plus one entry per semester (`term`, `label`, `hours`, `summary`, `courses`, optional `gpa`, `inProgress`). Each course is `{ code, name, hours, note, domains, description, skills }`; clicking it opens the description and skills. `education.domains` sets the filter chips above the timeline, and a course can sit in more than one domain |
| Experience | `experience[]` | `company`, `logo`, `logoBg`, `role`, `type` (Internship / Full-time / Part-time / Contract / Volunteer), `start`, `end`, `location`, `description`, `contributions`, `tags`, `people`, `links` |
| Projects | `projects.school[]`, `projects.software[]`, `projects.embedded[]` | `name`, `start`, `end`, `for`, `description`, `contributions`, `tags`, `links`, `people`, `slideshows` |
| Additional Experiences | `additional[]` | same as Experience, with `organization` in place of `company` |

`people` is a list of `{ name, role, url }`. `role` and `url` are optional.

### Experience and Additional Experiences: order and logos

Both pages use the same compact cards and sort themselves, so the order in `content.js` doesn't matter. Roles whose `end` is `"Present"` come first, side by side under "Current roles". Everything else follows under "Previous roles", newest first. Dates can be written as `"Oct 2026"`, `"October 2026"`, `"Fall 2025"` or just `"2024"`. To keep the order you wrote instead, set `sort: false` on the page (`pages.experience` or `pages.additional`).

Every card starts compact, showing the logo, company, role, dates and `tags` (your skills). Clicking a card opens the rest: role type, location, description, contributions, people and links.

Each role has a square logo tile. Put the image in `media/logos/` and point `logo` at it (a square mark works best; SVG or PNG). Use `logoBg` for a tile colour other than white. A role with no `logo` shows the company's initials instead. Company logos are trademarks of their owners and are used here only to show where I worked.

`pages.experience.links` adds buttons under the page intro (the LinkedIn button), and `links` on a role adds buttons at the bottom of its card.

### Images, videos and slideshows

Put your media in `media/` and reference it relative to `index.html`:

```js
slideshows: [
  {
    title: "Hardware",     // optional label
    interval: 3000,        // optional; ms between slides (default 3000)
    aspect: "4/3",         // optional frame shape (default 16/10)
    width: 320,            // optional; caps the width in px and centres it (for portrait video)
    fit: "contain",        // optional; "cover" crops (default), "contain" letterboxes
    position: "top",       // optional; which part to keep when cropping (default "center")
    slides: [
      { src: "media/robot-front.jpg", alt: "Robot, front view", caption: "Rev B chassis" },
      { src: "media/team.jpg", position: "center 90%", caption: "A tall photo in a wide frame: position picks the part to keep" },
      { src: "media/balance-test.mp4", caption: "Video slides autoplay muted" },
    ],
  },
  { title: "Testing", slides: [ /* ... */ ] },  // as many slideshows as you like
]
```

How slideshows behave:

- They advance every 3 seconds and loop seamlessly.
- They pause while hovered or keyboard-focused, and when scrolled off screen.
- Each one has arrows, progress bars, swipe/drag, and ←/→ keys.
- Clicking a slide, or its expand button, opens it full size with its caption; arrows, swipe and ←/→ move through that slideshow, and Esc or a click outside closes it.
- Visitors who turn on "reduce motion" in their OS don't get auto-advance, but can still press play.

The images in `media/placeholders/` are only for the mock data. Delete them once you've replaced every slide.

## Deploying (GitHub Pages)

1. Push to `main`.
2. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
3. The site appears at `https://<username>.github.io/portfolio/`.

## Project structure

```
index.html            page shell: nav, footer, script tags
content.js            ← all your content
assets/css/styles.css themes, layout, animations
assets/js/app.js      router (#/education, #/projects/embedded, …) and page rendering
assets/js/slideshow.js slideshow component
assets/js/particles.js animated background (particles floating up)
assets/fonts/         Figtree (self-hosted, SIL OFL)
media/                your images and videos
```

Routes: `#/` (home), `#/about`, `#/education`, `#/experience`, `#/projects/school`, `#/projects/software`, `#/projects/embedded`, `#/additional-experiences`.
