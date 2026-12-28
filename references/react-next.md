# React and Next.js

Read the installed framework version's own docs before relying on the APIs below; they change between releases.

## Loading the kit
Import `motion.css` once in the root layout. `motion.js` sets `window.Motion`, so import it in a client component for its side effect:

```tsx
'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import './motion.js';

export function MotionLayer() {
  const path = usePathname();
  useEffect(() => (window as any).Motion.init(document), [path]); // cleanup is the returned function
  return null;
}
```

`init` edits the DOM (word spans, nav pill, classes). Use `[data-words]` only on static text that React will not re-render.

## Page transitions (category 2)
Do not use `Motion.swap` for route changes: the router owns the DOM update. Where the installed React exports `ViewTransition`:

```tsx
<ViewTransition key={usePathname()} enter="page" exit="page" default="none">
  <div>{children}</div>
</ViewTransition>
```

Then style `::view-transition-old(.page)` and `::view-transition-new(.page)` (class selectors, with a dot) with the kit's `m-page-out` and `m-page-in` keyframes. Keying by path only means filters and search on the same page never animate. For 2b, wrap both the card image and the hero in `<ViewTransition name={`item-${id}`} share="morph">` and use `::view-transition-group(.morph)`. Without `ViewTransition`, leave pages swapping instantly.

`Motion.swap` still works for the theme circle (2d) when the update is a plain class change on `<html>`.

## Attributes to leave out in React
The kit CSS gives `[data-page]` and `[data-hero]` fixed transition names for plain multi-page sites. In a React app that uses `ViewTransition`, do not add those attributes. `data-lightbox`, `data-p` and the other hooks work as written.
