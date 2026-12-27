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
