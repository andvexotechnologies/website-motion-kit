---
name: website-motion-kit
description: All-in-one motion and interaction kit for websites - section transitions, page transitions, parallax, scroll animations, cursor interactions, media showcases and micro-interactions, with ready CSS and dependency-free JS. Use this whenever building, redesigning or polishing any website, landing page, portfolio or product page, and whenever someone says a site looks flat, static, boring or "needs animation", or asks for any hover, scroll, transition, parallax or cursor effect, even if they do not mention a kit.
---

# Website motion kit

Seven categories, four proven effects each. All code is in `assets/`; copy it into the project rather than rewriting it.

- `assets/motion.css` - every effect's styles, numbered to match the menu below. Set the `--m-*` tokens to the brand.
- `assets/motion.js` - `Motion.init(root)`, `Motion.swap(update, options)`, `Motion.burst(el)`. Plain script, no dependencies.
- `assets/demo.html` - every effect with working markup. Read the matching block for the exact HTML, and open the file in a browser to show someone the choices.
- `references/react-next.md` - read this when the project uses React or Next.js.

## Menu

| | Effect | Hook | Good for |
|---|---|---|---|
| **1 Sections** | 1a Reveal | `data-in` | any block, sparingly |
| | 1b Curtain | `data-in="curtain"` | one hero image or big panel |
| | 1c Stacked cards | `.m-stack` | 3-5 steps or case studies |
| | 1d Marquee band | `.m-band` | a break between two sections |
| **2 Pages** | 2a Fade and lift | `data-page`, `Motion.swap` | every route change |
| | 2b Shared element | `morph` option, `data-hero` | card to detail page |
| | 2c Still chrome | `data-chrome` | header, footer, chat button |
| | 2d Theme circle | `theme` option | light/dark switch |
| **3 Parallax** | 3a Speed layers | `data-speed="0.2"` | decorative shapes |
| | 3b Pointer depth | `data-depth="40"` | hero artwork |
| | 3c Drifting word | `.m-bigword` | a section's theme word |
| | 3d Slow picture | `.m-frame` + `data-p` | wide photography |
| **4 Scroll** | 4a Sideways track | `.m-scene` + `[data-track]` | process, timeline |
| | 4b Reel | `[data-shot]`, `[data-say]` | features with screenshots |
| | 4c Word by word | `[data-words]` | one manifesto sentence |
| | 4d Progress | `.m-progress`, `.m-timeline` | articles, roadmaps |
| **5 Cursor** | 5a Snap frame | automatic | design or studio sites |
| | 5b Label tag | `data-cursor="View"` | galleries, drag areas |
| | 5c Spotlight | `.m-spot` | feature cards |
| | 5d Tilt and magnet | `.m-tilt`, `.m-btn` | clickable cards, primary button |
| **6 Media** | 6a Rising screen | `.m-screen` | product hero |
| | 6b App dock | `.m-dock` | a family of products |
| | 6c Floating preview | `data-peek="url"` | text lists of work or services |
| | 6d Collage | `.m-collage` | 3 screenshots |
| **7 Micro** | 7a Button | `.m-btn` | main actions |
| | 7b Nav pill | `.m-nav` | desktop navigation |
| | 7c Success | `.m-tick`, `Motion.burst` | after a confirmed send or payment |
| | 7d Accordion | `.m-faq` | FAQs |

## Choosing

If the user has not picked, propose a set and say why, using the numbers so they can swap items. Motion reads as quality when it is rationed, so per page aim for: one signature moment (6a, 4a, 4b or 1c), quiet reveals, the site-wide basics (2a, 2c, 7a, 7b), and at most one cursor idea. Two pinned scenes in a row make visitors feel trapped. Dashboards, checkouts and forms get category 7 only.

Suggested starting sets:
- Agency or portfolio: 1c, 2a, 2b, 3c, 4a, 5a, 6c, 7a
- Product or SaaS landing: 1a, 2a, 3b, 4b, 5c, 6a, 7a, 7d
- Content or blog: 2a, 4d, 7b, 7d

## Rules that keep it from breaking

These come from faults met on real sites, so check them when adapting code.

- The page must read fully without JavaScript. Hide only what starts below the fold, after script runs.
- Honour reduced motion: pinned scenes collapse to normal flow and nothing stays invisible.
- Touch screens have no hover. Cursor effects run for a fine pointer only, and nothing important may live only in a hover (6c is a bonus, never the only way to see the picture).
- Animate `transform`, `opacity`, `translate`, `scale` and `clip-path`. Animating size or position causes stutter.
- Scroll and pointer handlers write CSS variables inside one animation frame, never framework state.
- `overflow: hidden` on an ancestor silently kills `position: sticky`. Use `overflow: clip`.
- A clip-pathed element can count as off-screen to `IntersectionObserver`; drive curtains from the scroll loop.
- Success effects fire after the server says yes, not on click.
- No custom cursor over text being read, typed or paid with, and keep the native cursor.

## Check before saying it is done

Scroll the whole page at phone and desktop width, then again with reduced motion emulated. Confirm there is no sideways scroll, nothing stays blank, keyboard focus reaches every control, and the console is clean.
