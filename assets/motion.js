/* Website motion kit. No dependencies. It writes CSS variables and classes; it never owns content.
   Call Motion.init(root) after the markup exists. It returns a cleanup function (call it on unmount). */
(function () {
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CLICKABLE = 'a[href], button:not(:disabled), summary, [role="button"]';
  const BLOCKED = 'input, textarea, select, label, form, iframe, [contenteditable], [role="dialog"], [data-no-cursor]';

  function init(root = document) {
    const all = (s) => [...root.querySelectorAll(s)];
    const off = [];
    const on = (target, type, fn, options) => {
      target.addEventListener(type, fn, options);
      off.push(() => target.removeEventListener(type, fn, options));
    };
    const add = (el) => { off.push(() => el.remove()); return document.body.appendChild(el); };
    const cleanup = () => off.splice(0).reverse().forEach((fn) => fn());

    /* 6b. Dock tabs work by click and keyboard; magnification is a mouse extra (below). */
    all('.m-dock').forEach((dock) => on(dock, 'click', (e) => {
      const tab = e.target.closest('[aria-controls]');
      if (!tab) return;
      dock.querySelectorAll('[aria-controls]').forEach((t) => {
        t.setAttribute('aria-selected', t === tab);
        document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
      });
    }));

    /* 2b between real pages: name the clicked picture so it travels into the next page's [data-hero]. */
    const morphed = [];
    const unmorph = () => morphed.splice(0).forEach((el) => Object.assign(el.style, { viewTransitionName: '', viewTransitionClass: '' }));
    on(document, 'click', (e) => {
      const source = e.target.closest?.('a[href]')?.querySelector('[data-morph]');
      if (!source || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      unmorph();
      all('[data-hero]').forEach((el) => { el.style.viewTransitionName = 'none'; morphed.push(el); });
      Object.assign(source.style, { viewTransitionName: 'm-hero', viewTransitionClass: 'morph' });
      morphed.push(source);
    });
    on(window, 'pageshow', (e) => e.persisted && unmorph());

    /* 6e lightbox with previous and next; without script each link just opens the picture. */
    all('[data-lightbox]').forEach((group) => {
      const box = document.createElement('dialog');
      box.className = 'm-light';
      box.setAttribute('aria-label', 'Picture viewer');
      box.innerHTML = '<img alt=""><form method="dialog"><button type="button" data-step="-1">Previous</button><button>Close</button><button type="button" data-step="1">Next</button></form>';
      add(box);
      const links = () => [...group.querySelectorAll('a[href]')];
      let at = 0;
      const show = (i) => {
        const list = links();
        at = (i + list.length) % list.length;
        box.firstChild.src = list[at].href;
        box.firstChild.alt = list[at].querySelector('img')?.alt || '';
      };
      on(group, 'click', (e) => {
        const link = e.target.closest('a[href]');
        if (!link || e.button || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        show(links().indexOf(link));
        box.showModal();
      });
      on(box, 'click', (e) => {
        if (e.target === box) box.close();
        else if (e.target.dataset.step) show(at + Number(e.target.dataset.step));
      });
      on(box, 'keydown', (e) => e.key === 'ArrowRight' ? show(at + 1) : e.key === 'ArrowLeft' && show(at - 1));
    });
    if (reduced()) return cleanup;
    const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.documentElement.classList.add('m-js');
    off.push(() => document.documentElement.classList.remove('m-js'));

    /* 1. Reveal: only what is still below the fold gets hidden, so nothing on screen blinks. */
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      seen.unobserve(e.target);
    }), { rootMargin: '0px 0px -10% 0px' });
    all('[data-in]').forEach((el) => {
      // A clipped box counts as invisible to the observer, so curtains are opened from the scroll loop.
      if (el.getBoundingClientRect().top <= innerHeight) return;
      el.classList.add('m-wait');
      if (el.dataset.in !== 'curtain') seen.observe(el);
    });
    off.push(() => { seen.disconnect(); all('.m-wait').forEach((el) => el.classList.remove('m-wait')); });
    all('.m-stack').forEach((s) => [...s.children].forEach((c, i) => c.style.setProperty('--i', i)));

    /* 4c. Split text into words. */
    all('[data-words]').forEach((el) => {
      if (el.dataset.split) return;
      el.dataset.split = '1';
      const words = el.textContent.trim().split(/\s+/);
      el.style.setProperty('--n', words.length);
      el.replaceChildren(...words.flatMap((w, i) => {
        const span = document.createElement('span');
        span.textContent = w;
        span.style.setProperty('--i', i);
        return [span, ' '];
      }));
    });

    /* 3 and 4. One animation frame for everything tied to scroll or pointer. */
    const progress = all('[data-p]');
    const layers = all('[data-speed], [data-depth]');
    const curtains = all('[data-in="curtain"].m-wait');
    const waiting = all('[data-in].m-wait');
    let px = 0, py = 0, frame = 0;
    function paint() {
      frame = 0;
      const vh = innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      document.documentElement.style.setProperty('--scrolled', max > 0 ? clamp(scrollY / max) : 0);
      curtains.forEach((el) => { if (el.getBoundingClientRect().top < vh * 0.8) el.classList.add('in'); });
      // A jump or a fast flick can pass a block between two frames; anything already above the view is shown.
      waiting.forEach((el) => { if (!el.classList.contains('in') && el.getBoundingClientRect().bottom < 0) el.classList.add('in'); });
      progress.forEach((el) => {
        const box = el.getBoundingClientRect();
        if (!box.height || box.bottom < -vh || box.top > vh * 2) return;
        const mode = el.dataset.p; // pin: tall scene; past: leaving the top; through: crossing the view
        const p = mode === 'pin' ? clamp(-box.top / (box.height - vh))
          : mode === 'past' ? clamp(-box.top / box.height)
          : clamp((vh * 0.6 - box.top) / box.height);
        el.style.setProperty('--p', p.toFixed(3));
        const shots = el.querySelectorAll('[data-shot]');
        if (shots.length) {
          const index = Math.min(shots.length - 1, Math.floor(p * shots.length));
          shots.forEach((s, i) => s.classList.toggle('on', i === index));
          el.querySelectorAll('[data-say]').forEach((s, i) => s.classList.toggle('on', i === index));
        }
        const track = el.querySelector('[data-track]');
        if (track) track.style.transform = `translate3d(${-p * Math.max(0, track.scrollWidth - document.documentElement.clientWidth)}px, 0, 0)`;
      });
      layers.forEach((el) => {
        const box = el.parentElement.getBoundingClientRect();
        const distance = box.top + box.height / 2 - vh / 2;
        if (Math.abs(distance) > vh * 1.6) return;
        const depth = Number(el.dataset.depth || 0);
        el.style.transform = `translate3d(${px * depth}px, ${distance * Number(el.dataset.speed || 0) + py * depth}px, 0)`;
      });
    }
    const ask = () => { frame ||= requestAnimationFrame(paint); };
    on(window, 'scroll', ask, { passive: true });
    on(window, 'resize', ask);
    off.push(() => cancelAnimationFrame(frame));
    ask();

    /* 7a. Ripple answers mouse and touch. */
    on(document, 'pointerdown', (e) => {
      const btn = e.target.closest?.('.m-btn');
      if (!btn || btn.disabled) return;
      const box = btn.getBoundingClientRect();
      const size = Math.hypot(box.width, box.height) * 2;
      const dot = document.createElement('span');
      dot.className = 'm-ripple';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - box.left}px;top:${e.clientY - box.top}px`;
      dot.addEventListener('animationend', () => dot.remove());
      btn.append(dot);
    });

    /* 7b. Gliding nav pill: follows hover and focus, rests on aria-current. */
    all('.m-nav').forEach((nav) => {
      const pill = document.createElement('i');
      pill.className = 'm-pill';
      pill.setAttribute('aria-hidden', 'true');
      nav.append(pill);
      off.push(() => pill.remove());
      const move = (el) => {
        if (!el) return void (pill.style.opacity = 0);
        pill.style.opacity = 1;
        pill.style.width = `${el.offsetWidth}px`;
        pill.style.translate = `${el.offsetLeft}px 0`;
      };
      const rest = () => move(nav.querySelector('[aria-current]'));
      on(nav, 'pointerover', (e) => e.target.closest('a') && move(e.target.closest('a')));
      on(nav, 'focusin', (e) => move(e.target.closest('a')));
      on(nav, 'pointerleave', rest);
      on(nav, 'focusout', rest);
      rest();
    });

    if (mouse) {
      /* 5. Cursor companion, spotlight, tilt, magnet, dock magnify, peek. */
      const cursor = document.createElement('div');
      cursor.className = 'm-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      cursor.innerHTML = '<div class="m-ring"></div><span class="m-tag"></span>';
      const framing = !!document.querySelector('[data-frame]');
      add(cursor);
      const tag = cursor.lastChild;
      const peek = document.createElement('img');
      peek.className = 'm-peek';
      peek.alt = '';
      peek.hidden = true;
      add(peek);
      let held = null;
      const release = () => {
        held && ['--pull-x', '--pull-y', '--tilt-x', '--tilt-y'].forEach((v) => held.style.removeProperty(v));
        held = null;
      };
      const hide = () => { cursor.dataset.mode = 'hidden'; peek.hidden = true; };
      on(document, 'pointermove', (e) => {
        if (e.pointerType === 'touch') return hide();
        px = e.clientX / innerWidth - 0.5;
        py = e.clientY / innerHeight - 0.5;
        if (layers.length) ask();
        const t = e.target;

        const label = t.closest('[data-cursor]')?.dataset.cursor;
        const link = framing && !t.closest(BLOCKED) && t.closest(CLICKABLE);
        let x = e.clientX, y = e.clientY;
        if (t.closest(BLOCKED)) cursor.dataset.mode = 'hidden';
        else if (label) { cursor.dataset.mode = 'label'; tag.textContent = label; }
        else if (link) {
          const box = link.getBoundingClientRect();
          cursor.dataset.mode = 'link';
          cursor.style.setProperty('--w', `${box.width + 10}px`);
          cursor.style.setProperty('--h', `${box.height + 10}px`);
          x = box.left - 5; y = box.top - 5;
        } else cursor.dataset.mode = 'idle';
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        const spot = t.closest('.m-spot');
        if (spot) {
          const b = spot.getBoundingClientRect();
          spot.style.setProperty('--x', `${e.clientX - b.left}px`);
          spot.style.setProperty('--y', `${e.clientY - b.top}px`);
        }
        const el = t.closest('.m-tilt, .m-btn[data-magnet]');
        if (held !== el) release();
        held = el;
        if (el) {
          const b = el.getBoundingClientRect();
          const rx = (e.clientX - b.left) / b.width - 0.5;
          const ry = (e.clientY - b.top) / b.height - 0.5;
          if (el.matches('.m-tilt')) {
            el.style.setProperty('--tilt-x', `${-ry * 6}deg`);
            el.style.setProperty('--tilt-y', `${rx * 6}deg`);
          } else {
            el.style.setProperty('--pull-x', `${rx * 10}px`);
            el.style.setProperty('--pull-y', `${ry * 5}px`);
          }
        }
        all('.m-dock > button').forEach((b) => {
          const r = b.getBoundingClientRect();
          const near = t.closest('.m-dock') ? clamp(1 - Math.abs(e.clientX - r.left - r.width / 2) / 140) : 0;
          b.style.setProperty('--z', (1 + near * 0.45).toFixed(3));
        });
        const row = t.closest('[data-peek]');
        peek.hidden = !row;
        if (row) {
          if (peek.getAttribute('src') !== row.dataset.peek) peek.src = row.dataset.peek;
          peek.style.translate = `${Math.min(e.clientX + 24, innerWidth - 280)}px ${e.clientY - 80}px`;
        }
      }, { passive: true });
      on(window, 'scroll', hide, { passive: true });
      on(window, 'blur', hide);
      on(document.documentElement, 'pointerleave', () => { hide(); release(); });
    }
    return cleanup;
  }

  /* 2. Run a DOM update inside a view transition. Without support, or with reduced motion, it just runs.
     theme: {x, y} grows the new theme from that point. morph: the element that becomes the next hero. */
  function swap(update, { theme, morph } = {}) {
    if (!document.startViewTransition || reduced()) return void update();
    const html = document.documentElement;
    if (theme) {
      html.classList.add('m-theming');
      html.style.setProperty('--m-x', `${theme.x}px`);
      html.style.setProperty('--m-y', `${theme.y}px`);
    }
    const name = (el, n, c) => el && Object.assign(el.style, { viewTransitionName: n, viewTransitionClass: c });
    const page = () => !theme && document.querySelector('[data-page]:not([hidden])');
    name(page(), 'page', '');
    name(morph, 'm-hero', 'morph');
    const vt = document.startViewTransition(() => {
      name(page(), '', '');
      name(morph, '', '');
      update();
      name(page(), 'page', '');
      if (morph) name(document.querySelector('[data-page]:not([hidden]) [data-hero]'), 'm-hero', 'morph');
    });
    // A browser may skip the animation (hidden tab, resize). The update still runs, so ignore the rejection.
    vt.ready.catch(() => {});
    vt.finished.catch(() => {}).finally(() => html.classList.remove('m-theming'));
  }

  /* 7c. Confetti from an element, for a confirmed success. */
  function burst(el) {
    if (reduced()) return;
    const b = el.getBoundingClientRect();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2, reach = i % 2 ? 62 : 44;
      const bit = document.createElement('i');
      bit.className = 'm-bit';
      bit.setAttribute('aria-hidden', 'true');
      bit.style.cssText = `left:${b.left + b.width / 2}px;top:${b.top + b.height / 2}px;background:var(${['--m-primary', '--m-accent', '--m-warm'][i % 3]});--dx:${Math.cos(a) * reach}px;--dy:${Math.sin(a) * reach}px`;
      bit.addEventListener('animationend', () => bit.remove());
      document.body.append(bit);
    }
  }

  // Server rendering imports this file too, where there is no window.
  if (typeof window !== 'undefined') window.Motion = { init, swap, burst };
})();
