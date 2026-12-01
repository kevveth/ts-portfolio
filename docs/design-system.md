# Design system

How the site looks today, written down so new work matches it. This records
the current design; it is not a redesign plan.

- Tokens and component CSS: `src/styles.css` (the source of truth; read values
  there, don't copy them).
- Fonts: `src/fonts.css`, `public/fonts/`.
- Theme behavior: `src/lib/theme.ts`, `src/components/theme-toggle.tsx`.
- Visual reference with live previews:
  [Kenneth Rathbun Site System](https://claude.ai/artifact/9buh4ySkgd3fpgSsWf3pLz)
  (private; this file is enough to follow the rules).

**Core** marks what Kenneth chose to protect: the two themes and the name
block, layout and spacing, and motion. Change those only when he asks.

## Principles

- One narrow column, small type, a lot of space around it. No sidebars, hero
  bands, or full-bleed sections.
- Green is the only color. It shows up as a solid fill: the name block, a
  hovered link label, the send button.
- Mono is the voice. Navigation, dates, labels, and most page copy are
  JetBrains Mono. Space Grotesk is for project titles and descriptions.
- Square and flat. No rounded corners or shadows on public pages.
- Screenshots are the only imagery.

## Themes (Core)

The two themes are one palette swapped, not two designs.

- `--background` and `--foreground` trade values between `:root` and `.dark`.
- `--brand` (emerald) is the same in both themes, so the name block never
  changes.
- `--brand-ink` is the green that sits directly on the page. It matches
  `--brand` in light and turns lighter in dark so it stays readable.
- `--muted-foreground` is for secondary text in both themes.
- Use `--brand` only as a fill behind `--brand-foreground`. For green on the
  page (outlines, icon hover), use `--brand-ink`. `--brand` as text on the
  dark page is too low in contrast.
- Focus rings use `--ring` (which is `--brand-ink`), 2px solid, 2px offset.
  On highlight links, put the outline on the inner label.
- `THEME_COLORS` in `src/lib/theme.ts` mirrors `--background`. Change both
  together.
- `--card`, `--popover`, `--secondary`, `--muted`, `--accent`, `--input`,
  `--destructive`, and `--primary` belong to the shadcn primitives on `/style`.
  Don't use them on public pages.

Theme switching: an inline script applies the saved choice or the OS
preference before first paint. The lamp flips to the opposite of what's on
screen; if that matches the OS, the saved choice is cleared.

## Type

Use the existing recipes in `src/styles.css`; don't invent new sizes.

| Role | Use |
| --- | --- |
| The name (only) | `.site-name` — Arial italic, outside the site fonts on purpose (Core) |
| Page h1 on text pages | `.index-label` — small mono, bold |
| Running copy on text pages | `.about-page` / `.contact-page` |
| Home pitch | `.home-pitch-line` (the one larger line), `.home-pitch-detail` |
| Group labels on home ("client work") | `.home-group-label` — small muted mono |
| Project tile text | `.project-preview-title`, `.project-preview-description` |
| Work index rows | `.project-index-meta`, `.project-index-title`, `.project-index-tagline` |
| Case study | `.news-date`, `.news-title`, `.news-body`; long form adds `.project-news-long` |
| Byline, footer, nav | `.site-byline`, `.personal-footer`, `.personal-navigation` |

Size variables: `--type-support`, `--type-label`, `--type-compact`,
`--type-fine`, `--leading-body`. Headings stay small; an About or Contact h1 is
a small mono label, not a large title. Interface words are lowercase.

## Layout and spacing (Core)

- Wrap page content in `.site-frame` (`--site-width` minus `--page-inset`).
  The case study uses `--story-width`.
- Home: the pitch, then "client work" (one full-width tile per client
  project), then "side projects" (compact thumbnail rows). Grouping comes from
  each project's `kind` in `src/content/projects.ts`.
- Work (`/projects`): a text index, one bordered row per project (year, kind,
  title, tagline). The same at every width; the home page carries the images.
- Case study: short stories use two columns (gallery beside the text). A story
  with `sections` switches to the long form, one column of 14px text (about 65
  characters a line): title and intro first, then the media at full width,
  then the sections.
- Every tappable link or control is at least `--control-size` tall.
- The header holds only the name, the lamp, and the byline. Navigation lives
  in the footer.
- One phone breakpoint (`max-width: 599px` in `src/styles.css`). Below it
  case studies stack, index rows put year and kind on one line, and the
  footer centers.
- Reuse the spacing steps already in `src/styles.css` (header, footer, and
  case-study padding and gaps) rather than adding new one-off values.

## Motion (Core)

- The only big motion is the theme reveal: the new theme grows as a circle
  from the lamp (to light) or shrinks back into it (to dark). See
  `.theme-revealing` in `src/styles.css`.
- Small motion: the lamp's press scale and the `brand-link` underline sweep
  (`--ease-out`).
- With reduced motion, the reveal is skipped and everything else collapses
  to near zero. Keep that for anything new.
- Don't add entrance animations, parallax, or scroll effects.
- Animated demos (GIFs) never play on their own. Show a first-frame still for
  each theme and a "play demo" button that swaps in the GIF (see
  `animation` in `src/content/projects.ts`).

## Components: which to use

Public pages are built from plain CSS classes, not the shadcn primitives.

| Need | Use |
| --- | --- |
| Site identity | `SiteHeader` (`site-header.tsx`) |
| Switch themes | `ThemeToggle` |
| Page links | `SiteNavigation` (in the footer) |
| An inline action ("visit live site", "back home") | `.detail-link` with an inner `.link-label`; add an `aria-hidden` `.link-arrow` (→ inside the site, ↗ for external) when it needs to read as an action |
| A link inside a sentence | underlined link (see `.privacy-page a`) |
| Show a project | `ProjectPreview` (`variant="feature"` for the large tile, `"compact"` for a thumbnail row) |
| List every project | the index on `/projects` (`.project-index-*`) |
| Case-study screenshots | `ProjectStoryGallery` |
| A form | follow `-contact-form.tsx` and the `.contact-*` classes |
| Page end | `SiteFooter` |

`Button`, `Badge`, `Surface`, `Section`, `PageIntro`, and `SectionHeading`
only render on `/style`. They are rounded and use the cool shadcn neutrals.
Before using one on a public page, ask Kenneth whether to restyle it to the
shipped look or use the classes above.

## States

- Hover and focus on links: the label fills with `--brand` and
  `--brand-foreground`. Focus adds a `--brand-ink` outline.
- Current page: bold, no color change. Inside a case study, "work" stays bold
  with `aria-current="location"`; only `/projects` itself is `"page"`.
- Errors: a sentence under the field plus `aria-invalid`. Never color alone.

## Voice

- First person, plain, short sentences.
- Lowercase interface words: "work", "about", "contact", "send".
- Numeric dates: "10/2026".
- Status messages say what to do next and offer email as the fallback.
- No exclamation marks or emoji. No claims the project evidence doesn't
  support (see AGENTS.md).

## Do and don't

- Do read token values from `src/styles.css` and reference them by name.
- Do check new pages in both themes at phone and desktop widths.
- Do keep text at WCAG AA contrast in both themes.
- Don't add new colors, fonts, shadows, or rounded corners to public pages.
- Don't hard-code colors in components; use the tokens.
- Don't put words other than the name in the name block.
