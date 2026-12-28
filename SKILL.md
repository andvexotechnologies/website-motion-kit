---
name: website-motion-kit
description: Build a complete, good-looking website from a short request - page plans, design presets, section styles and a starter page, plus 28 motion effects (section and page transitions, parallax, scroll animations, cursor interactions, media showcases, micro-interactions). Use this whenever someone asks to make, build, redesign or polish a website, landing page, portfolio, business site or product page, even from a one-line prompt, or says a site looks flat, plain or "needs animation".
license: MIT
compatibility: Any coding agent that can read and write project files. The optional check script needs Node.js, Playwright and an installed Chrome or Playwright browser.
---

# Website motion kit

Takes a short request to a finished site: plan, design, content, motion, check.

File paths here are relative to the folder that holds this file.

## Workflow
1. **Look first.** Read the project folder: existing code, logo, photos, copy, brand colours. An existing site keeps its framework and brand; use this kit for what it lacks.
2. **Brief.** You need: what the business is, who visits, the one action they should take, pages wanted, real facts (name, contact, prices, hours), and a style or reference. Ask for what is missing in **one** message with a suggested answer for each. If the user wants it built straight away, or cannot be asked, choose sensibly, say what you assumed, and mark missing facts `[[like this]]`.
3. **Plan.** Read `references/blueprints.md`, pick the page plan and preset, choose effects by number.
4. **Build.** Read `references/design.md`. For a new plain site, copy `assets/motion.css`, `motion.js`, `site.css` and start from `template.html`. Take section markup from `references/sections.md`; `assets/demo.html` shows each effect running. In React or Next.js read `references/react-next.md`.
5. **Check.** `node <skill-folder>/scripts/check.cjs index.html about.html --out shots` with every page listed (about 30 seconds a page, so allow a long timeout), fix what it reports, then look at the screenshots yourself and fix what looks weak: empty areas, cramped text, repetitive sections, poor contrast. If you cannot view images, say the look was not reviewed. If the script cannot run, check by hand as listed at the end, and say what you could not check.
6. **Report.** What was built, what was assumed, every `[[fact]]` still needed, what is not connected (forms, payments, hosting). Publish or deploy only when asked.

## Files
- `assets/motion.css`, `assets/motion.js` - the effects. `Motion.init(root)`, `Motion.swap(update, options)`, `Motion.burst(el)`. No dependencies.
- `assets/site.css` - four presets, layout, header with phone menu, hero, cards, forms, footer.
- `assets/template.html` - starter page.
- `assets/demo.html` - every effect with working markup.
- `references/` - blueprints, section recipes, design and content, React and Next.js.
- `scripts/check.cjs` - finds broken layout, hidden content and missing basics.

## Menu

| | Effect | Hook | Good for |
|---|---|---|---|
| **1 Sections** | 1a Reveal | `data-in` | any block, sparingly |
| | 1b Curtain | `data-in="curtain"` | one hero image or big panel |
| | 1c Stacked cards | `.m-stack` | 3-5 steps or case studies |
| | 1d Marquee band | `.m-band` | a break between two sections |
| **2 Pages** | 2a Fade and lift | `data-page`, `Motion.swap` | every route change |
| | 2b Shared element | `data-morph` + `data-hero` (pages), `morph` option (one page) | card to detail page |
| | 2c Still chrome | `data-chrome="header"`, `"footer"`, `"float"` | one element each |
| | 2d Theme circle | `theme` option | light/dark switch |
| **3 Parallax** | 3a Speed layers | `data-speed="0.2"` | decorative shapes |
| | 3b Pointer depth | `data-depth="40"` | hero artwork |
| | 3c Drifting word | `.m-bigword` | a section's theme word |
| | 3d Slow picture | `.m-frame` + `data-p` | wide photography |
| **4 Scroll** | 4a Sideways track | `.m-scene[data-p="pin"]`, `.m-pin`, `[data-track]` | process, timeline |
| | 4b Reel | same scene + `.m-shots`, `[data-shot]`, `[data-say]` | features with screenshots |
| | 4c Word by word | `[data-words]` | one manifesto sentence |
| | 4d Progress | `.m-progress`, `.m-timeline` | articles, roadmaps |
| **5 Cursor** | 5a Snap frame | `<body data-frame>` | design or studio sites |
| | 5b Label tag | `data-cursor="View"` | galleries, drag areas |
| | 5c Spotlight | `.m-spot` | feature cards |
| | 5d Tilt and magnet | `.m-tilt`, `.m-btn[data-magnet]` | clickable cards, primary button |
| **6 Media** | 6a Rising screen | `.m-screen` in `data-p="through"` | product hero |
| | 6b App dock | `.m-dock` | a family of products |
| | 6c Floating preview | `data-peek="url"` | text lists of work or services |
| | 6d Collage | `.m-collage` | 3 screenshots |
| | 6e Lightbox | `data-lightbox` | photo galleries |
| **7 Micro** | 7a Button | `.m-btn` | main actions |
| | 7b Nav pill | `.m-nav` | desktop navigation |
| | 7c Success | `.m-tick`, `Motion.burst` | after a confirmed send or payment |
| | 7d Accordion | `.m-faq` | FAQs |

## Choosing

Nothing but reveals, transitions and the basics happens unless you add it: every cursor effect is opt-in. Motion reads as quality when it is rationed, so per page aim for: one signature moment (6a, 4a, 4b or 1c), quiet reveals, the site-wide basics (2a, 2c, 7a, 7b), and at most one cursor idea. Never put two pinned scenes (4a, 4b, 4c) next to each other. Dashboards, checkouts and forms get category 7 only. The blueprints give a ready set for each kind of site; when the user picks by number, follow the user.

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
