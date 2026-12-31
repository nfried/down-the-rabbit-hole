# Visual identity

Aim for a personal journal with the editorial pacing of The Pudding, the data clarity of Our World in Data and the curiosity of Atlas Obscura. Let the question, evidence and voice of each piece shape its layout.

## Initial palette and type

| Role | Value | Intended use |
| --- | --- | --- |
| Paper | `#FAF9F6` | Page background |
| Ink | `#242424` | Body copy and labels |
| Primary accent | `#245442` | Links, controls and emphasis |
| Secondary accent | `#B85C38` | Highlights and selected marks |
| Headings | Source Serif 4, serif | Titles and section breaks |
| Body | Source Sans 3, sans-serif | Prose, captions and controls |
| Data | IBM Plex Mono, monospace | Figures, tables and coordinates |

Define shared tokens once. Check contrast for each foreground and background pairing, especially small rust-colored labels. Use ink where needed. Underline links and pair color with direct labels, shapes or line styles.

## Reading and interaction

- Start with a clear title, short introduction and dates. Aim for a prose measure around 65 characters and generous spacing between sections.
- Allow maps and charts to span the page. Keep captions, units, sources and uncertainty close to the relevant marks. On narrow screens, simplify ticks and move controls above the figure.
- Give each figure a text summary and an accessible route to important values. Support keyboard, touch and pointer input, visible focus and reduced motion. Avoid hover-only explanations.
- Reuse article frames, figures, captions, citations and controls where useful. Let distinct investigations have their own visual forms.
- Use fine rules and occasional scientific illustrations with documented rights. Avoid dashboard grids, excessive rounded cards, gradients, shadows, decorative motion, gratuitous icons and emoji.

Review real articles at desktop and mobile widths, with zoom and keyboard navigation. Check long titles, missing covers, dense labels and failed data loads.

## Site assets

The masthead rabbit in `src/rabbit.svg` and the decorative court in the NBA investigation are original SVGs. The court uses a 94 by 50 playing area and represents no particular season or venue. Source Serif 4 and Source Sans 3 use Fontsource variable packages. IBM Plex Mono uses the regular Latin subset. Vite serves the fonts locally. Retain the SIL Open Font License notices supplied in each package when distributing fonts.
