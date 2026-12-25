import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

const nav = document.getElementById('floating-nav');
const dispatchToggle = document.getElementById('dispatch-toggle');
const dispatchClose = document.getElementById('dispatch-close');
const dispatchPopover = document.getElementById('dispatch-popover');
const openDispatchButtons = document.querySelectorAll<HTMLElement>('[data-open-dispatch]');

const heroVideo = document.getElementById('hero-video') as HTMLVideoElement | null;
const heroPoster = document.getElementById('hero-poster') as HTMLImageElement | null;
const videoToggle = document.getElementById('video-toggle') as HTMLButtonElement | null;
const videoToggleLabel = document.getElementById('video-toggle-label');
const iconPause = document.getElementById('icon-pause');
const iconPlay = document.getElementById('icon-play');

let userPaused = false;
let videoLoaded = false;

function setToggleUI(isPlaying: boolean) {
  if (!videoToggle || !videoToggleLabel || !iconPause || !iconPlay) return;
  videoToggle.setAttribute('aria-pressed', String(!isPlaying));
  videoToggle.setAttribute('aria-label', isPlaying ? 'Pause background video' : 'Play background video');
  videoToggleLabel.textContent = isPlaying ? 'Pause Film' : 'Play Film';
  iconPause.classList.toggle('hidden', !isPlaying);
  iconPlay.classList.toggle('hidden', isPlaying);
}

function loadAndPlayHeroVideo(force = false) {
  if (!heroVideo) return;
  const src = heroVideo.dataset.src;
  if (!src) return;

  if (!videoLoaded) {
    heroVideo.src = src;
    heroVideo.load();
    videoLoaded = true;
  }

  const revealVideo = () => {
    heroVideo.style.opacity = '1';
    if (heroPoster) {
      heroPoster.style.opacity = '0';
    }
    setToggleUI(true);
  };

  const playPromise = heroVideo.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        if (heroVideo.readyState >= 2) {
          revealVideo();
        } else {
          heroVideo.addEventListener('canplay', revealVideo, { once: true });
        }
      })
      .catch(() => {
        // Autoplay blocked or unavailable; keep high-res poster cleanly visible
        setToggleUI(false);
        if (force) {
          videoToggleLabel && (videoToggleLabel.textContent = 'Play Film');
        }
      });
  } else {
    revealVideo();
  }
}

// Progressive video loading: paint LCP poster first, then stream video asynchronously
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

if (heroVideo) {
  if (prefersReducedMotion || saveData) {
    userPaused = true;
    setToggleUI(false);
  } else {
    // Load video smoothly right after initial paint so poster wins LCP
    const scheduleLoad = () => {
      window.setTimeout(() => {
        if (!userPaused) loadAndPlayHeroVideo(false);
      }, 280);
    };

    if (document.readyState === 'complete') {
      scheduleLoad();
    } else {
      window.addEventListener('load', scheduleLoad, { once: true });
    }
  }
}

// Accessible pause / play button
videoToggle?.addEventListener('click', () => {
  if (!heroVideo) return;
  if (!videoLoaded || heroVideo.paused) {
    userPaused = false;
    loadAndPlayHeroVideo(true);
    setToggleUI(true);
  } else {
    userPaused = true;
    heroVideo.pause();
    setToggleUI(false);
  }
});

// Multi-number Dispatch Popover (PRD §5.1)
function setPopoverOpen(open: boolean) {
  if (!dispatchPopover || !dispatchToggle) return;
  dispatchPopover.setAttribute('data-open', String(open));
  dispatchToggle.setAttribute('aria-expanded', String(open));
}

dispatchToggle?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = dispatchPopover?.getAttribute('data-open') === 'true';
  setPopoverOpen(!isOpen);
});

dispatchClose?.addEventListener('click', () => setPopoverOpen(false));

openDispatchButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setPopoverOpen(true);
    dispatchClose?.focus();
  });
});

document.addEventListener('click', (e) => {
  if (!dispatchPopover || dispatchPopover.getAttribute('data-open') !== 'true') return;
  const target = e.target as Node;
  if (!dispatchPopover.contains(target) && target !== dispatchToggle && !dispatchToggle?.contains(target)) {
    setPopoverOpen(false);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && dispatchPopover?.getAttribute('data-open') === 'true') {
    setPopoverOpen(false);
    dispatchToggle?.focus();
  }
});

// Floating nav scroll state
const updateNavState = () => {
  if (!nav) return;
  nav.classList.toggle('nav-scrolled', window.scrollY > 48);
};
updateNavState();
window.addEventListener('scroll', updateNavState, { passive: true });

// Hero entrance, ScrollTrigger transitions & subtle pointer-responsive depth
if (!prefersReducedMotion) {
  const ctx = gsap.context(() => {
    // 1. Theatrical Video Frame Expansion Entrance + Staggered Masked Headline Reveal
    const introTl = gsap.timeline({
      defaults: { ease: 'power4.out' },
    });

    introTl
      .fromTo(
        '[data-hero-frame]',
        {
          clipPath: 'inset(7% 5.5% 7% 5.5% round 26px)',
          scale: 1.07,
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          scale: 1,
          duration: 1.25,
          clearProps: 'clipPath',
        },
        0
      )
      .from(
        '[data-nav-module]',
        {
          y: -18,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        0.18
      )
      .from(
        '[data-hero-eyebrow]',
        {
          y: 16,
          opacity: 0,
          duration: 0.65,
          clearProps: 'transform,opacity',
        },
        0.26
      )
      .from(
        '[data-hero-line]',
        {
          yPercent: 112,
          opacity: 0.15,
          duration: 0.92,
          stagger: 0.11,
          clearProps: 'transform,opacity',
        },
        0.32
      )
      .from(
        '[data-hero-sub], [data-hero-actions], [data-hero-hud]',
        {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        0.6
      );

    // 2. Scroll-linked Hero Recession & Seamless Overlapping Intro Transition
    const heroStage = document.querySelector('[data-hero-stage]');
    if (heroStage) {
      gsap.to('[data-hero-scroll-wrap]', {
        scale: 0.935,
        yPercent: -5,
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
        overflow: 'hidden',
        ease: 'none',
        scrollTrigger: {
          trigger: heroStage,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to('[data-parallax-copy]', {
        yPercent: -14,
        opacity: 0.12,
        ease: 'none',
        scrollTrigger: {
          trigger: heroStage,
          start: 'top top',
          end: '72% top',
          scrub: 0.5,
        },
      });

      gsap.to('[data-hero-progress]', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: heroStage,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // 3. Overlapping Intro Panel Editorial Choreography
    gsap.from('[data-intro-reveal]', {
      y: 38,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '[data-intro-section]',
        start: 'top 78%',
        once: true,
      },
    });

    gsap.from('[data-intro-fade]', {
      y: 24,
      opacity: 0,
      duration: 0.78,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '[data-intro-section]',
        start: 'top 74%',
        once: true,
      },
    });

    gsap.from('[data-metric-item]', {
      y: 28,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '[data-metric-strip]',
        start: 'top 84%',
        once: true,
      },
    });

    // 4. Intro Hub Image Parallax & Aperture Wipe
    const mediaWrap = document.querySelector('[data-intro-media-wrap]');
    const mediaImg = document.querySelector('[data-intro-media]');
    if (mediaWrap && mediaImg) {
      gsap.fromTo(
        mediaWrap,
        { clipPath: 'inset(10% 0% 0% 0% round 28px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: mediaWrap,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        mediaImg,
        { yPercent: -8, scale: 1.06 },
        {
          yPercent: 4,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: mediaWrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }

    // 5. Subtle Pointer-Responsive Depth & Parallax (desktop fine pointers only)
    if (!isCoarsePointer) {
      const mediaPlane = document.querySelector<HTMLElement>('[data-parallax-media]');
      const gridPlane = document.querySelector<HTMLElement>('[data-parallax-grid]');
      const copyPlane = document.querySelector<HTMLElement>('[data-pointer-copy]');

      if (mediaPlane && gridPlane && copyPlane && heroStage) {
        const mediaX = gsap.quickTo(mediaPlane, 'x', { duration: 0.9, ease: 'power3.out' });
        const mediaY = gsap.quickTo(mediaPlane, 'y', { duration: 0.9, ease: 'power3.out' });
        const gridX = gsap.quickTo(gridPlane, 'x', { duration: 1.1, ease: 'power3.out' });
        const gridY = gsap.quickTo(gridPlane, 'y', { duration: 1.1, ease: 'power3.out' });
        const copyX = gsap.quickTo(copyPlane, 'x', { duration: 0.75, ease: 'power3.out' });
        const copyY = gsap.quickTo(copyPlane, 'y', { duration: 0.75, ease: 'power3.out' });

        heroStage.addEventListener('pointermove', (event: Event) => {
          const e = event as PointerEvent;
          const rect = heroStage.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          mediaX(-nx * 22);
          mediaY(-ny * 14);
          gridX(nx * 14);
          gridY(ny * 10);
          copyX(nx * 6);
          copyY(ny * 4);
        });

        heroStage.addEventListener('pointerleave', () => {
          mediaX(0);
          mediaY(0);
          gridX(0);
          gridY(0);
          copyX(0);
          copyY(0);
        });
      }
    }
  });

  window.addEventListener('pagehide', () => ctx.revert(), { once: true });
}

// B6: Preserve hash target scroll position on initial page load / reload
if (window.location.hash) {
  const hashTarget = document.querySelector(window.location.hash);
  if (hashTarget) {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      hashTarget.scrollIntoView({ behavior: 'auto' });
    });
  }
}

// F4: Lightweight enquiry tracking for Call, WhatsApp & Quote actions
function trackEnquiry(eventName: string, meta?: Record<string, string>) {
  const w = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: eventName, ...meta });
  }
  window.dispatchEvent(new CustomEvent('nl:track', { detail: { event: eventName, ...meta } }));
}

document.addEventListener('click', (e) => {
  const anchor = (e.target as HTMLElement | null)?.closest('a');
  if (!anchor) return;
  const href = anchor.getAttribute('href') || '';
  if (href.startsWith('tel:')) trackEnquiry('call_tap', { target: href.slice(4) });
  else if (href.includes('wa.me/')) trackEnquiry('whatsapp_tap');
});

document.getElementById('quote-form')?.addEventListener('submit', () => {
  trackEnquiry('quote_submit');
});
