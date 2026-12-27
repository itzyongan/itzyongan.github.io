(() => {
  'use strict';

  const roleEl = document.getElementById('role');
  if (roleEl) {
    const roles = [
      'Aspiring security analyst',
      'Learning ethical hacking',
      'Exploring system vulnerabilities',
    ];
    let i = 0,
      j = 0,
      del = false;
    (function tick() {
      const s = roles[i];
      j += del ? -1 : 1;
      roleEl.textContent = s.slice(0, j);
      let d = del ? 30 : 70;
      if (!del && j === s.length) {
        del = true;
        d = 1400;
      } else if (del && j === 0) {
        del = false;
        i = (i + 1) % roles.length;
        d = 300;
      }
      setTimeout(tick, d);
    })();
  }

  const canHover = matchMedia('(hover: hover)').matches;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const nav = document.querySelector('nav');
  const menuBtn = nav.querySelector('.menu-btn');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  let state = 'joined',
    anchor = 0,
    lastY = scrollY;
  let rejoinTimer,
    landedAt = 0; // landedAt: when the nav finishes sliding back down after being hidden
  let gestureOpen = false,
    gestureTimer;
  // Nav link click: keep the nav visible while the smooth scroll runs
  let navLock = false,
    lockTimer;
  function unlockNav() {
    clearTimeout(lockTimer);
    if (!navLock) return;
    navLock = false;
    lastY = Math.max(scrollY, 0);
    anchor = lastY;
    setState(lastY > 8 ? 'split' : 'joined');
  }
  function lockNav() {
    navLock = true;
    clearTimeout(lockTimer);
    lockTimer = setTimeout(unlockNav, 1200); // fallback if no scroll happens
  }
  ['wheel', 'touchstart'].forEach((t) => addEventListener(t, unlockNav, { passive: true }));
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') unlockNav();
  });

  function setState(next) {
    state = next;
    nav.classList.toggle('split', next !== 'joined');
    nav.classList.toggle('gone', next === 'gone');
    if (next === 'gone') setMenu(false);
  }
  setState(scrollY > 8 ? 'split' : 'joined');

  addEventListener(
    'scroll',
    () => {
      const y = Math.max(scrollY, 0);
      if (navLock && y > 8) {
        lastY = y;
        clearTimeout(lockTimer);
        lockTimer = setTimeout(unlockNav, 150); // scroll settled
        return;
      }
      if (y <= 8) {
        lastY = y;
        clearTimeout(rejoinTimer);
        if (state === 'gone') {
          setState('split');
          landedAt = performance.now() + 650;
        }
        const wait = landedAt - performance.now();
        if (wait > 0) {
          // it is still sliding down: let it land straight, then contract
          rejoinTimer = setTimeout(() => {
            if (scrollY <= 8) setState('joined');
          }, wait);
        } else setState('joined');
        return;
      }
      clearTimeout(rejoinTimer);
      // one scroll gesture = one step: events within 200 ms of each other count as the same scroll
      const closeGesture = () => {
        gestureOpen = false;
      };
      if (gestureOpen) {
        clearTimeout(gestureTimer);
        gestureTimer = setTimeout(closeGesture, 200);
      }
      const dy = y - lastY;
      if (Math.abs(dy) < 6) return;
      if (gestureOpen) {
        lastY = y;
        return;
      }
      gestureOpen = true;
      clearTimeout(gestureTimer);
      gestureTimer = setTimeout(closeGesture, 200);
      if (dy > 0) {
        // scrolling down: first scroll splits the nav, the next one hides it
        if (state === 'joined') {
          setState('split');
          anchor = y;
        } else if (state === 'split') setState('gone');
      } else if (state === 'gone') {
        // scrolling up only ever shows the nav; it never hides it
        setState('split');
        anchor = y;
        landedAt = performance.now() + 650;
      }
      lastY = y;
    },
    { passive: true },
  );

  const themeBtn = nav.querySelector('.theme-btn');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  nav.querySelector('.logo').addEventListener('click', (e) => {
    e.preventDefault();
    setMenu(false);
    lockNav(); // keep the nav in place while the page scrolls up
    scrollTo({ top: 0, behavior: 'smooth' });
  });

  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    metaTheme.content = next === 'dark' ? '#0b0a12' : '#eef3f4';
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}
  });

  const logoEl = nav.querySelector('.logo');
  const linksEl = nav.querySelector('#nav-links');
  function layoutNav() {
    const set = (k, v) => nav.style.setProperty(k, v.toFixed(1) + 'px');
    if (innerWidth > 640) {
      set('--lx', linksEl.offsetLeft - (logoEl.offsetLeft + logoEl.offsetWidth));
      set('--tx', linksEl.offsetLeft + linksEl.offsetWidth - themeBtn.offsetLeft);
      set('--mx', 0);
      set('--pl', logoEl.offsetLeft + parseFloat(nav.style.getPropertyValue('--lx')));
      set(
        '--pr',
        nav.offsetWidth -
          (themeBtn.offsetLeft +
            themeBtn.offsetWidth +
            parseFloat(nav.style.getPropertyValue('--tx'))),
      );
    } else {
      // mobile: no movement. Name left, toggle + menu right, full-width bar
      ['--lx', '--tx', '--mx', '--pl', '--pr'].forEach((k) => set(k, 0));
    }
  }
  const settle = () =>
    requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.remove('static')));
  layoutNav();
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(() => {
      layoutNav();
      settle();
    });
  else settle();
  addEventListener('resize', () => {
    nav.classList.add('static');
    layoutNav();
    settle();
  });

  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('div a').forEach((a) =>
    a.addEventListener('click', () => {
      lockNav();
      setMenu(false);
    }),
  );
  addEventListener('pointerdown', (e) => {
    if (!nav.contains(e.target)) setMenu(false);
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });
  matchMedia('(min-width: 641px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });

  const TAP_OUTLINE_MS = 600;

  addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'mouse') return;
      const item = e.target.closest('.skill, .link, .feature, .btn');
      if (!item) return;

      item.classList.add('tap');
      setTimeout(() => item.classList.remove('tap'), TAP_OUTLINE_MS);
    },
    true,
  );

  if (!canHover) return;

  const GLASS = '.feature, .link, .skill, .btn';

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const glass = e.target.closest(GLASS);
    if (!glass) return;

    const box = glass.getBoundingClientRect();
    glass.style.setProperty('--gx', e.clientX - box.left + 'px');
    glass.style.setProperty('--gy', e.clientY - box.top + 'px');
  });

  const menu = document.querySelector('nav div');
  const pill = document.createElement('span');
  pill.className = 'pill';
  nav.append(pill); // sits at nav level so it can glide from the links onto the toggle

  let hideTimer;
  const showPill = (el) => {
    clearTimeout(hideTimer);
    if (nav.classList.contains('gone')) return;
    const n = nav.getBoundingClientRect(),
      r = el.getBoundingClientRect();
    pill.style.left = r.left - n.left - 12 + 'px';
    pill.style.width = r.width + 24 + 'px';
    pill.style.opacity = 1;
  };
  const hidePill = () => {
    clearTimeout(hideTimer);
    pill.style.opacity = 0;
  };
  const scheduleHide = () => {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hidePill, 60);
  };

  menu.querySelectorAll('a').forEach((el) => {
    el.addEventListener('mouseenter', () => showPill(el));
    el.addEventListener('mouseleave', scheduleHide);
    el.addEventListener('focus', () => {
      if (el.matches(':focus-visible')) showPill(el);
    });
    el.addEventListener('blur', scheduleHide);
  });

  new MutationObserver(() => {
    if (nav.classList.contains('gone')) hidePill();
  }).observe(nav, { attributes: true, attributeFilter: ['class'] });

  const blobs = [...document.querySelector('.bg').children];
  const depth = [-0.06, 0.05, -0.04];

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const cx = e.clientX - innerWidth / 2,
      cy = e.clientY - innerHeight / 2;
    blobs.forEach((blob, i) => {
      blob.style.translate = `${cx * depth[i]}px ${cy * depth[i]}px`;
    });
  });
})();

// Block double-tap-to-zoom on touch devices (pinch zoom still works)
(() => {
  let last = 0;
  addEventListener(
    'touchend',
    (e) => {
      const now = Date.now();
      if (now - last < 300 && e.cancelable) e.preventDefault();
      last = now;
    },
    { passive: false },
  );
})();
