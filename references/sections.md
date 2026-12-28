# Section recipes

Paste, then change the words and pictures. Classes come from `site.css` and `motion.css`.

## Hero with a rising product screen (6a)
No pinning: the screen is visible on load, tilted, and flattens in the first scroll.
```html
<section class="hero center"><div class="wrap">
  <h1>Claim</h1><p class="lead">Support line.</p>
  <div class="btn-row" style="justify-content:center"><a class="m-btn" href="#contact">Main action</a></div>
</div></section>
<div class="wrap" data-p="through"><div class="m-screen"><img src="screen.png" alt="The dashboard" width="1200" height="750"></div></div>
```

## Features with a reel (4b)
Pinned. `--scene` is the scroll length: about 100vh per picture. The number of `data-shot` and `data-say` must match.
```html
<section class="m-scene" data-p="pin" style="--scene:300vh"><div class="m-pin"><div class="wrap split">
  <div><h2>Heading</h2><p data-say>First</p><p data-say>Second</p><p data-say>Third</p></div>
  <div class="m-shots"><img class="media" data-shot src="1.png" alt="..."><img class="media" data-shot src="2.png" alt="..."><img class="media" data-shot src="3.png" alt="..."></div>
</div></div></section>
```
On a phone the text and picture stack inside one screen, so keep each caption to a line.

## Photo hero
```html
<section class="cover"><img src="hero.jpg" alt="..." style="--focus:50% 30%">
  <div class="wrap"><h1>Claim</h1><p class="lead">Line.</p><div class="btn-row"><a class="m-btn" href="#contact">Main action</a><a class="m-btn ghost" href="#work">See work</a></div></div>
</section>
```

## Gallery with lightbox (6e)
```html
<div class="gallery" data-lightbox><a href="full-1.jpg"><img src="small-1.jpg" alt="..." width="600" height="800"></a></div>
```

## Thumbnail that grows into the next page (2b, real pages)
```html
<a class="card" href="project.html"><img class="media" data-morph src="p.jpg" alt="..."><h3>Project</h3></a>
<!-- on project.html, once -->
<img class="media" data-hero src="p.jpg" alt="...">
```

## Picture not supplied yet
```html
<div class="photo">Photo: the shop front in morning light</div>
```

## Pricing, menu, hours
```html
<ul class="list"><li><span>Item<small>Short note</small></span><strong>Price</strong></li></ul>
<div class="grid"><article class="card m-spot"><h3>Plan</h3><p class="price">Price</p><ul class="ticks"><li>Included thing</li></ul><a class="m-btn" href="#contact">Choose</a></article></div>
```

## Questions (7d)
```html
<div class="m-faq"><details><summary>Question?</summary><p>Answer.</p></details></div>
```

## Last call
```html
<section class="section band center"><div class="wrap"><h2>Same main action, restated</h2><a class="m-btn" href="#contact">Main action</a></div></section>
```

## Phone action bar (local business)
Place before the footer. Use it only when you have the real number.
```html
<div class="callbar" data-chrome="float"><a class="m-btn" href="tel:+910000000000">Call</a><a class="m-btn ghost" href="MAP LINK">Directions</a></div>
```

## Effects that need their own wrapper
- 3a, 3b: `<span class="m-orb" data-speed="0.2" data-depth="40" style="right:10vw;top:40px"></span>` inside a positioned section.
- 3c: `<div class="m-bigword">WORD</div>` as a child of a section at least `60vh` tall, with `data-p="through"` on the section.
- 3d: `<div class="m-frame" data-p="through" style="--frame:21/9;--focus:50% 40%"><img ...></div>`. It crops, so keep the subject central.
- 4a: `.m-scene[data-p="pin"] > .m-pin > [data-track] > .card.m-track-card`. Keep links out of the track, since keyboard focus cannot scroll it.
- 4c: `<p class="m-words" data-words>` inside a pinned scene with `--scene:240vh`.
- `data-p` values: `through` (crossing the screen), `pin` (tall pinned scene), `past` (leaving at the top).

## Several pages
- One HTML file per page with the same header and footer, `aria-current="page"` on the active link, its own `<title>`, description and `h1`. For more than four pages, generate them with a small script or use the project's framework.
- Load `motion.css` in every page: that is what makes the fade (2a) and morph (2b) work. They need a browser with cross-document view transitions; others just load the page.
- On a single-page site 2a and 2c do nothing, so do not count them.
