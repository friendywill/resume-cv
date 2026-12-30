# Claude History

Record of prompts and responses per CLAUDE.md policy.

---

## 2026-04-24

### Prompt

> Have a look at all the files that I have added. After this, take a look at
> RESUME.md, and try to build a full-stack website based on this RESUME.md.
> Make sure to strictly follow CLAUDE.md, and ensure you take a read through
> all of the git commit history to get some more context. For some more
> context, I already have a website located at will.friendy.dev, or on
> github.com/friendywill/web, please ensure you look through both of these
> website for some more context. This website will eventually have the domain
> will.friendy.dev, so do not point to files by doing will.friendy.dev, just
> use local routes.

### Response summary

Explored all source files, git history, existing website (will.friendy.dev —
vanilla HTML/CSS static site), and GitHub repo (friendywill/web). Built the
following:

- Fixed `RESUME.md`: proper heading structure, local-route links, removed
  placeholder contact section.
- Updated `index.html`: title "William Friend — CV", meta description.
- Updated `src/styles.css`: Tailwind v4 + Typography plugin, CSS custom
  property design tokens, dark mode via `prefers-color-scheme`, print styles.
- Created `src/lib/resume.ts`: typed contact data (email, GitHub, PDF link)
  with `lucide-react` icons.
- Created `src/components/cv/CvHeader.tsx`: header with name, title, and
  contact icon links.
- Updated `src/routes/__root.tsx`: removed devtools from React tree (Vite
  plugin handles devtools in dev).
- Updated `src/routes/index.tsx`: imports `RESUME.md?raw`, parses with
  `marked`, renders via Tailwind Typography `prose` class.
- Added `marked@18` dependency.

---

## 2026-12-27

### Prompt

> Fix all diagnostics from vtsls and any lint errors using eslint.

### Response summary

- Reinstalled the incomplete `typescript` package (missing `lib.*.d.ts`
  files), which caused the false "cannot find global type" diagnostics.
- Gave `LinkedInIcon` a default title, fixing Biome's `noSvgWithoutTitle`.
- Applied Biome's safe fixes: `import type`, import order, and formatting.
- Ran ESLint from outside the repository, as the project uses Biome. It
  reported no errors, and no dependency was added.

### Prompt

> Lets add a feature which allows PDF generation of the markdown file. Also,
> add a link which allow's downloading the RESUME.md file.

### Response summary

- Added `src/lib/resumePdf.ts`, which converts the markdown to a PDF using
  `pdfmake` (a dev dependency, so it is not in the client bundle).
- Added `src/lib/resumeAssetsPlugin.ts`, a Vite plugin that emits
  `/resume.pdf` and `/RESUME.md` at build time and serves both in dev.
- Added a "Download Markdown" link, and made both file links downloads.
- Moved contact details to `src/lib/contact.ts`, shared by site and PDF.
- Added tests for the PDF generator and the header links.

### Prompt

> Generate a commit to reflect the changes

### Response summary

- Re-ran all checks, then committed the staged changes to `feat/pdf-export`.

### Prompt

> Let's take a look at some better designs for my resume website, take a look
> and redesign it with the same or similar colour scheme.
>
> Try to make the layout of the links at the top look better.

### Response summary

- Redesigned the header: larger name, downloads as buttons, and contact links
  in their own row (stacked on mobile).
- Split `RESUME.md` into sections with `src/lib/resumeSections.ts`, rendered by
  a new `CvSection` with headings in a sticky side column on desktop.
- Moved colours to Tailwind theme tokens, replacing inline styles, and used a
  lighter accent blue in dark mode for readable contrast.
- Fixed the "Engieer" typo in the title, which also appeared in the PDF.
- Added tests for the section parser.

### Prompt

> Yep commit the changes

### Response summary

- Committed the redesign to `feat/redesign`.

### Prompt

> Let's have a look at adding an effect in, similar to the one on
> https://brittanychiang.com/, let's change up some of the design to be some
> what similar. Instead of putting the title's to the left, let's add them to
> the top of the paragraphs. Add a table of contents to the left.

### Response summary

- Added `Spotlight`, a soft glow behind the content that follows the mouse.
- Moved the header to a sticky left column on desktop, with a new
  `TableOfContents` that highlights the section being read.
- Moved section titles above their content.
- Darkened muted text in light mode to keep it readable under the glow.
- Added tests for section ids, active section and table of contents links.

### Prompt

> Let's change up some of the colour's a bit, just enough to look different from
> https://brittanychiang.com/, the contents table should look different too.

### Response summary

- Changed the palette from navy and blue to neutral charcoal and violet.
- Restyled the table of contents as a labelled rail with a highlighted active
  item, replacing the lines that grew on hover.

### Prompt

> Let's revert back to the original colour design, but reverse the background
> colour, and the colour surrounding the mouse when it hovers over the page.

### Response summary

- Restored the navy and blue palette, keeping the new table of contents.
- Swapped the page background and spotlight colours: the page is now tinted
  blue, and the area around the mouse is the original background colour.

### Prompt

> When clicking on the contents, let's make the scroll smooth and animated,
> make it a fast animation. Let's add a hover affect similar to the background
> hover affect to all the other elements.

### Response summary

- Added `scrollToSection`, a 350 ms animated scroll for the table of contents.
  It replaces CSS smooth scrolling, which the router was overriding. It stops
  if the user scrolls, and is skipped for reduced motion.
- Added `Glow.module.css`, a smaller spotlight that follows the mouse inside
  the hovered button, link, heading, paragraph or list item.

### Prompt

> The hover effect around the normal text is not what I had in mind, I wanted
> the text to have a small subtle hover affect on the actual text, not around
> it. Keep the current effect for the table of contents and buttons, change it
> for everything else. Ensure the icons on the bottom left of the screen have
> that subtle hover effect. Leave the new icons I added in for now. The smooth
> animated scrolling is not doing anything on my Zen browser or MS Edge.

### Response summary

- Added `TextGlow.module.css`, which tints the letters nearest the mouse, and
  used it for all text except the table of contents and buttons.
- Made the contact icons change tint when their link is hovered.
- Found that scrolling does not animate because Windows animation effects are
  turned off, which makes browsers request reduced motion.

### Prompt

> Seems we lost the hover effect on buttons and table of contents entries, add
> them back. Also, the logo's on the bottom right do have a hover effect, but
> they are not the same as the hover effect as the background, please ensure
> this. Also, the title "Contents" does not have that hover effect, please add
> it in. There also seems to be a bug when I hover over a list entry, the bullet
> point disappears, please fix this.

### Response summary

- The button and contents glow was only missing in the running dev server,
  which had cached an empty `Glow.module.css`. Saving the file restored it.
- Added `ContactIcon`, which fills icons with a gradient that follows the mouse.
- Added the text effect to the "Contents" title.
- Fixed bullets disappearing while their list item is hovered.

### Prompt

> Leave the scolling as is, add the same hover effect to the text/icons of the
> buttons, and add the hover effect to the line on the left hand side of the
> table of contents, but only for going vertically, if moving horizontally over
> the table of contents/over the button, the level of hover should remain the
> same, but moving vertically anywhere within the button should activate the
> hover effect to move vertically too. There also seems to be a small bug where
> scrolling while hovering over the text in the markdown section, causes the
> text to disappear and reappear, please fix this.

### Response summary

- Added the text effect to button and contents labels, and to the download icon
  by generalising `ContactIcon` into `GlowIcon`.
- Added a glow to the contents line that only follows the mouse vertically.
- Changed the resume text effect to a tint blended over normal text, instead of
  transparent text over a viewport-fixed gradient, so it cannot disappear.
- Added `trackGlow`, which gives each hovered element its own mouse position.

### Prompt

> Let's add the same hover effect to the line breaks

### Response summary

- Added a glow to the divider lines, which follows the mouse when it is near.

### Prompt

> Let's make the hover effect more pronounced on text

### Response summary

- Strengthened and widened the text tint, using blend modes that leave the
  background unchanged. Links in the resume now change colour as a whole.

### Prompt

> Let's add some extra area outside the text so the hover effect happens a bit
> earlier before hovering over the actual text, so hovering near the text will
> induce the hover effect. also, the buttons on the contents should have the
> rounded corners on the left hand side removed to just be square corners.

### Response summary

- Text now glows when the mouse is within 32px, using `trackGlow` to mark it.
- Contents entries have square corners on the left when hovered.

### Prompt

> When hovering over a button under the current selected button, make the bottom
> button's right hand top corner squared, and make the top button's bottom right
> corner squared, make this transition animated. Do the same if the button being
> hovered is above the currently highlighted button, but where the top button's
> bottom right corner is squared, and the bottom button's bottom right corner is
> squared.

### Response summary

- The touching right corners of the current contents entry and a hovered
  neighbour now animate to square, joining the two highlights.

### Prompt

> Commit everything, leave the new icons

### Response summary

- Committed the layout and hover effects to `feat/redesign`, without the new
  icons in `public/`.

### Prompt

> The dissapearing text is gone, it seems the generated pdf has an issue where on
> slashes (/), the hover over that text is broken up by each slash, same with
> spaces in the certification bullet points but where the spaces cause this
> separation. Let's also add my name, social links and job titles to the
> markdown download.

### Response summary

- Kept each PDF link in one piece; `pdfmake` was splitting them at spaces and
  slashes.
- Added `createResumeMarkdown`, which puts the job titles and contact links
  below the name in the markdown download.

### Prompt

> Fix the TAFE link

### Response summary

- Made site-relative links absolute in the markdown download.

### Prompt

> Let's commit

### Response summary

- Committed the PDF link fix and markdown download changes to `main`.

### Prompt

> Let's add a small section under the table of contents with logo's for my tech
> stack/tech skills.

### Response summary

- Added `TechStack`, a row of logos for the skills in `RESUME.md` with the same
  hover glow. Azure, AWS and C# are left out, as the icon package lacks them.

### Prompt

> Let's also add a burger icon for when in a mobile view for the contents. You can
> optimize the spacing on short screens for the icons, lets change the order of
> icons, Kubernetes first, add Azure DevOps in next, then digital ocean, then the
> Azure logo, remove github actions, then linux, then git, then python, then the
> rest of the icons, remove the java icon, let's add some other observiability
> logs, just grafana, alert manager, promethueus, and loki

### Response summary

- Added `MobileContents`, a menu button with the table of contents on screens
  without the side column. Both share the new `ContentsList`.
- Tightened the side column in short windows, so it fits without scrolling.
- Reordered the tech stack and added Azure DevOps, Azure, Grafana, Prometheus
  and Loki. Alertmanager shares the Prometheus logo, as it has none of its own.

### Prompt

> Let's add the AWS logo to my tech stack, also add Tailscale, netbird and
> pangolin.

### Response summary

- Added AWS, Tailscale, NetBird and Pangolin to the tech stack, and widened the
  list on desktop so that it stays at two rows.

### Prompt

> Let's also add docker and hyper v to my tech stack

### Response summary

- Added Docker and Hyper-V to the tech stack, and laid the logos out in a grid
  on desktop so that they stay at two rows.

### Prompt

> Let's add a quick animation when hovering over the contact links, where the
> underline slides in from the left to the right on hover

### Response summary

- Replaced the contact links' underline with a line that slides in from the
  left on hover and keyboard focus. It appears at once with reduced motion.

### Prompt

> commit this

### Response summary

- Committed the underline animation on `feat/contact-link-underline`.

### Prompt

> Make it so that the downloaded files are named Resume, William Friend

### Response summary

- Named the downloads `Resume, William Friend.pdf` and
  `Resume, William Friend.md`. Their URLs are unchanged.

### Prompt

> Let's add a bit of padding to the top of the page, the summary title and
> William Friend title is too close to the top

### Response summary

- Doubled the top padding of both columns from 24px to 48px on short desktop
  windows. Taller windows already had 80px.

### Prompt

> yep that's fine commit it

### Response summary

- Committed the top padding change on `fix/top-padding`.
