import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/space-grotesk';
import './style.css';
import { renderPage } from './template';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('Could not find the #app mount point');

app.innerHTML = renderPage();

/* ------------------------------------------------------------------ */
/*  Footer year                                                        */
/* ------------------------------------------------------------------ */

const year = document.querySelector<HTMLElement>('#year');
if (year) year.textContent = String(new Date().getFullYear());

/* ------------------------------------------------------------------ */
/*  Header: scrolled state + mobile navigation                         */
/* ------------------------------------------------------------------ */

const header = document.querySelector<HTMLElement>('#site-header');
const menuToggle = document.querySelector<HTMLButtonElement>('#menu-toggle');
const mobileMenu = document.querySelector<HTMLElement>('#mobile-menu');
const iconOpen = document.querySelector<HTMLElement>('[data-menu-open]');
const iconClose = document.querySelector<HTMLElement>('[data-menu-close]');

const setMenu = (open: boolean) => {
    if (!header || !menuToggle || !mobileMenu) return;

    mobileMenu.classList.toggle('hidden', !open);
    header.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    iconOpen?.classList.toggle('hidden', open);
    iconClose?.classList.toggle('hidden', !open);
};

menuToggle?.addEventListener('click', () => {
    setMenu(Boolean(mobileMenu?.classList.contains('hidden')));
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});

window.matchMedia('(min-width: 64rem)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
});

const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 16);
};

onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ------------------------------------------------------------------ */
/*  Scroll spy for the desktop navigation                              */
/* ------------------------------------------------------------------ */

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
const navSections = navLinks
    .map((link) => document.querySelector<HTMLElement>(link.hash))
    .filter((section): section is HTMLElement => section !== null);

if ('IntersectionObserver' in window && navSections.length > 0) {
    const setActive = (id: string | null) => {
        navLinks.forEach((link) => {
            const isActive = link.hash === `#${id}`;
            link.classList.toggle('is-active', isActive);
            if (isActive) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    };

    const spy = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = (entry.target as HTMLElement).id;
                    // Ignore the tail end of the previous section while it scrolls out.
                    if (window.scrollY > 120) setActive(id);
                }
            });
        },
        { rootMargin: '-30% 0px -65% 0px', threshold: 0 },
    );

    navSections.forEach((section) => spy.observe(section));

    window.addEventListener(
        'scroll',
        () => {
            if (window.scrollY < 120) setActive(null);
        },
        { passive: true },
    );
}

/* ------------------------------------------------------------------ */
/*  Reveal-on-scroll                                                   */
/* ------------------------------------------------------------------ */

const revealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

if ('IntersectionObserver' in window && revealElements.length > 0) {
    document.documentElement.classList.add('reveal-ready');

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const element = entry.target as HTMLElement;
                const delay = element.dataset.revealDelay;
                if (delay) element.style.setProperty('--reveal-delay', delay);

                element.classList.add('is-visible');
                observer.unobserve(element);
            });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    revealElements.forEach((element) => revealObserver.observe(element));
}

/* ------------------------------------------------------------------ */
/*  Deep links (e.g. /#videos)                                         */
/* ------------------------------------------------------------------ */

const initialTarget = (() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    return id ? document.getElementById(id) : null;
})();

if (initialTarget) {
    requestAnimationFrame(() => initialTarget.scrollIntoView());
}
