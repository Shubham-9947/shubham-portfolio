# Shubham Pal — portfolio

A single-page editorial portfolio in the style of the Margionalia template:
warm paper, near-black display serif, hand-written blue notes, and a section
tag in the top bar that follows the scroll.

| Section | Content |
| --- | --- |
| `#cover` | "Portfolio" cover, name, role pill, scroll cue |
| `#hello` | Portrait card with six annotations and a short introduction |
| `#experience` | The three roles from the resume, with headline figures |
| `#skills` | Tool tiles, backend / data / cloud lists |
| `#projects` | Five phone cards in a dark deck, each with an app picture and tech logos |
| `#mr-robo`, `#koinpro`, `#pickara` | Project detail rows with CSS device mocks |
| `#contact` | Thank-you note, email, phone, LinkedIn |

## Motion

- **Lenis** smooth scrolling, driven by the GSAP ticker.
- **GSAP + ScrollTrigger** for masked word reveals, paragraph fades, drawn
  annotation lines, staggered rows, a scroll progress line, card tilt-up and
  parallax on the project mocks. All of it respects `prefers-reduced-motion`.
- **Heading scroll:** every heading drifts letter by letter, leans and fades as
  it scrolls away. The blue notes and blue drawn lines float up and down by
  about 15px, all the time.
- **Pencil trail:** a small blue line follows the cursor and fades out.
- **three.js** backdrop: 1600 points that sit on a sphere and fold into a wave
  sheet as the page scrolls, with pointer parallax.

## Where things live

- `src/portfolio/data.ts` — every string, role, skill, project and figure.
- `src/portfolio/chrome.tsx` — doodles, split text, top bar, section wrapper.
- `src/portfolio/*.tsx` — one file per screen, plus `Mocks.tsx` for the browser
  and phone mock-ups and `Backdrop.tsx` for three.js.
- `src/portfolio/useScrollFx.ts` — Lenis setup and all scroll animations.
- `src/styles.css` — tokens, layout and the paper/ink look.
- `public/tech/*.svg` — tool logos used on the phone cards and detail rows.
- `public/phones/*.jpg` — the pictures inside the five phone cards.
- `public/portrait.webp` — the photo in the about section.

## Develop

```sh
bun install
bun run dev        # http://localhost:5360
bun run typecheck
bun run build
```
