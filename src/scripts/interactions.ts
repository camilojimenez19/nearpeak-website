export {};

// Page interactions: scroll reveals, header state, tabs, spotlight cards,
// cursor glow, magnetic buttons, mobile menu and the WhatsApp contact form.

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
);
document.querySelectorAll('.reveal, .next-card').forEach((el) => revealObserver.observe(el));

// Header background, scroll progress bar and process line.
const header = document.querySelector<HTMLElement>('.site-header');
const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
const process = document.querySelector<HTMLElement>('.process');

function onScroll(): void {
  const scrollTop = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  header?.classList.toggle('scrolled', scrollTop > 20);
  progressBar?.style.setProperty('--progress', String(max > 0 ? scrollTop / max : 0));

  if (process) {
    const rect = process.getBoundingClientRect();
    const start = window.innerHeight * 0.85;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / (rect.height + window.innerHeight * 0.3)));
    process.style.setProperty('--line-progress', String(progress));
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Highlight the nav link of the section in view.
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.main-nav a'));
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navLinks.forEach((link) => link.classList.toggle('current', link.hash === `#${entry.target.id}`));
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
navLinks.forEach((link) => {
  const section = document.querySelector(link.hash);
  if (section) sectionObserver.observe(section);
});

// Mobile menu.
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
menuToggle?.addEventListener('click', () => {
  const open = header?.classList.toggle('menu-open') ?? false;
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.forEach((link) =>
  link.addEventListener('click', () => {
    header?.classList.remove('menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }),
);

// Plan tabs with a sliding indicator.
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.tab'));
const indicator = document.querySelector<HTMLElement>('.tab-indicator');

function moveIndicator(tab: HTMLElement): void {
  if (!indicator) return;
  indicator.style.left = `${tab.offsetLeft}px`;
  indicator.style.top = `${tab.offsetTop}px`;
  indicator.style.width = `${tab.offsetWidth}px`;
  indicator.style.height = `${tab.offsetHeight}px`;
}

function activateTab(tab: HTMLButtonElement): void {
  tabs.forEach((t) => {
    const active = t === tab;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
    if (panel) {
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    }
  });
  moveIndicator(tab);
  tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    activateTab(next);
  });
});
const initialTab = tabs.find((t) => t.classList.contains('active'));
if (initialTab) {
  moveIndicator(initialTab);
  window.addEventListener('resize', () => {
    const current = tabs.find((t) => t.classList.contains('active'));
    if (current) moveIndicator(current);
  });
  document.fonts?.ready.then(() => moveIndicator(tabs.find((t) => t.classList.contains('active')) ?? initialTab));
}

// Pointer effects (desktop only).
if (finePointer && !reducedMotion) {
  const glow = document.querySelector<HTMLElement>('.cursor-glow');
  const tilt = document.querySelector<HTMLElement>('.tilt');
  let pointerX = 0;
  let pointerY = 0;
  let frame = 0;

  const render = () => {
    frame = 0;
    if (glow) glow.style.transform = `translate(${pointerX - 280}px, ${pointerY - 280}px)`;
    if (tilt) {
      const rx = (pointerY / window.innerHeight - 0.5) * -12;
      const ry = (pointerX / window.innerWidth - 0.5) * 16;
      tilt.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      document.body.classList.add('has-pointer');
      if (!frame) frame = requestAnimationFrame(render);
    },
    { passive: true },
  );

  // Spotlight that follows the cursor inside cards.
  document.querySelectorAll<HTMLElement>('.spotlight').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });

  // Buttons that lean toward the cursor.
  document.querySelectorAll<HTMLElement>('.magnetic').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
    });
    button.addEventListener('pointerleave', () => {
      button.style.transform = '';
    });
  });
}

// Contact form: compose a WhatsApp message (no backend needed on GitHub Pages).
const form = document.querySelector<HTMLFormElement>('.contact-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const lines = [
    form.dataset.intro ?? '',
    '',
    `• ${data.get('name') ?? ''}`,
    data.get('business') ? `• ${data.get('business')}` : '',
    `• ${data.get('service') ?? ''}`,
    data.get('message') ? `\n${data.get('message')}` : '',
  ].filter((line) => line !== '');
  const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
});

// Calendly popup: load the widget only when a booking button is first clicked.
// Without JavaScript the links still open Calendly in a new tab.
declare global {
  interface Window {
    Calendly?: { initPopupWidget: (options: { url: string }) => void };
  }
}

let calendlyLoader: Promise<void> | null = null;

function loadCalendly(): Promise<void> {
  if (calendlyLoader) return calendlyLoader;
  calendlyLoader = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.append(css);
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Calendly failed to load'));
    document.head.append(script);
  });
  return calendlyLoader;
}

document.querySelectorAll<HTMLAnchorElement>('[data-calendly]').forEach((link) => {
  link.addEventListener('pointerenter', () => void loadCalendly().catch(() => undefined), { once: true });
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const url = `${link.href}${link.href.includes('?') ? '&' : '?'}hide_gdpr_banner=1&locale=${document.documentElement.lang}`;
    loadCalendly()
      .then(() => window.Calendly?.initPopupWidget({ url }))
      .catch(() => window.open(link.href, '_blank', 'noopener'));
  });
});

// Process slider (mobile): keep the dots in sync with the swiped step.
const stepsTrack = document.querySelector<HTMLElement>('.process-steps');
const stepDots = Array.from(document.querySelectorAll<HTMLButtonElement>('.process-dots button'));
if (stepsTrack && stepDots.length) {
  const steps = Array.from(stepsTrack.children) as HTMLElement[];
  const syncDots = () => {
    const left = stepsTrack.scrollLeft;
    let current = 0;
    steps.forEach((step, i) => {
      if (Math.abs(step.offsetLeft - stepsTrack.offsetLeft - left) < Math.abs(steps[current].offsetLeft - stepsTrack.offsetLeft - left)) current = i;
    });
    if (stepsTrack.scrollLeft + stepsTrack.clientWidth >= stepsTrack.scrollWidth - 4) current = steps.length - 1;
    stepDots.forEach((dot, i) => dot.classList.toggle('active', i === current));
  };
  stepsTrack.addEventListener('scroll', () => requestAnimationFrame(syncDots), { passive: true });
  stepDots.forEach((dot, i) =>
    dot.addEventListener('click', () =>
      stepsTrack.scrollTo({ left: steps[i].offsetLeft - stepsTrack.offsetLeft - 24, behavior: reducedMotion ? 'auto' : 'smooth' }),
    ),
  );
}
