# Muhammad Faraz Khalil — Portfolio

Vite + React 18 + Tailwind CSS, animated with GSAP, deployed to GitHub Pages.

Live: https://fezu22.github.io/Portfolio/

## Design

"Ledger" theme: warm paper (`#F5F2EB`), ink (`#111318`), one cobalt accent (`#2B4BEE`)
and a highlighter yellow (`#FFD23F`). Space Grotesk for headings, Inter for body,
JetBrains Mono for labels and numbers. Colour tokens live in `tailwind.config.js`;
every text/background pair used passes WCAG AA.

## Develop

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run deploy
```

Builds to `dist/` and pushes it to the `gh-pages` branch. `base` in `vite.config.js` is `/Portfolio/` to match the repo name.

## Editing content

All copy lives in `src/data/` — you should not need to touch JSX to change text.

| File | What it holds |
| --- | --- |
| `src/data/profile.js` | Name, email, social links, headline numbers |
| `src/data/content.js` | Hero, About and Contact copy |
| `src/data/experience.js` | Work history |
| `src/data/projects.js` | Project cards (order, text, stack, image, links) |
| `src/data/skills.js` | Skill groups and the constellation layout |

### Project images

Put screenshots in `public/projects/` using the filename set in `projects.js`
(e.g. `textile-wholesale.png`). Until a file exists, the card shows a neutral
"Screenshot coming soon" placeholder.

### Project links

Set `live` / `code` to a real URL to show the button. Leave them `null` to hide it.

## Motion

GSAP + ScrollTrigger handle the hero entrance, stat counters and scroll reveals
(`src/lib/motion.js`). Everything is skipped under `prefers-reduced-motion: reduce`
and reverted on unmount.
