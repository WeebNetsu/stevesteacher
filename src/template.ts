import type { Series, Video } from './data';
import {
    EXTRA_TOPICS,
    FEATURED_VIDEO,
    MARQUEE_TOPICS,
    MORE_VIDEOS,
    NAV_LINKS,
    SERIES,
    SITE,
    STATS,
    playlistUrl,
    watchUrl,
} from './data';
import { brandMark, icons } from './icons';

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

const wordmark = (size = 'text-[15px] sm:text-[17px]') => `
<span class="font-display ${size} font-bold tracking-tight text-white">
    <span class="font-mono font-medium text-white/50">&lt;/</span>STEVE'S <span class="text-brand-green">TEACHER</span><span class="font-mono font-medium text-white/50">&gt;</span>
</span>`;

const logo = () => `
<a href="#top" class="group flex shrink-0 items-center gap-2.5" aria-label="Steve's Teacher — back to top">
    ${brandMark('h-9 w-9 shrink-0 transition-transform duration-500 group-hover:-rotate-6', 'header')}
    ${wordmark()}
</a>`;

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */

const header = () => `
<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-950">Skip to content</a>
<header id="site-header" class="fixed inset-x-0 top-0 z-50">
    <div class="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        ${logo()}
        <nav class="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            ${NAV_LINKS.map(
                (l) =>
                    `<a href="${l.href}" data-nav-link class="nav-link rounded-full px-4 py-2 text-sm font-medium text-white/60 transition hover:text-white">${l.label}</a>`,
            ).join('')}
        </nav>
        <div class="flex items-center gap-2">
            <a href="${SITE.subscribe}" target="_blank" rel="noopener noreferrer" class="hidden items-center gap-2 rounded-full bg-brand-gold px-4 py-2.5 text-sm font-semibold text-ink-950 transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffd35a] sm:inline-flex">
                ${icons.youtube('h-[18px] w-[18px]')} Subscribe
            </a>
            <button id="menu-toggle" type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white transition hover:bg-white/10 lg:hidden" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
                <span data-menu-open>${icons.menu('h-5 w-5')}</span>
                <span data-menu-close class="hidden">${icons.close('h-5 w-5')}</span>
            </button>
        </div>
    </div>
    <div id="mobile-menu" class="hidden border-t border-white/10 bg-ink-950/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden">
        <nav class="flex flex-col" aria-label="Mobile navigation">
            ${NAV_LINKS.map(
                (l) =>
                    `<a href="${l.href}" class="flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-medium text-white/80 transition hover:bg-white/[0.05] hover:text-white">${l.label}${icons.arrowRight('h-4 w-4 text-white/30')}</a>`,
            ).join('')}
        </nav>
        <a href="${SITE.subscribe}" target="_blank" rel="noopener noreferrer" class="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand-gold px-5 py-3 text-sm font-semibold text-ink-950">
            ${icons.youtube('h-[18px] w-[18px]')} Subscribe on YouTube
        </a>
    </div>
</header>`;

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

const heroVisual = () => `
<div class="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-[30rem]" data-reveal data-reveal-delay="150ms">
    <div class="relative aspect-square w-full">
        <div class="absolute inset-[16%] rounded-full bg-gradient-to-tr from-brand-teal/30 via-[#5b3df5]/35 to-brand-gold/30 blur-3xl" aria-hidden="true"></div>
        <div class="animate-spin-slower absolute inset-[2%] rounded-full border border-dashed border-white/12" aria-hidden="true"></div>
        <div class="absolute inset-[11%] rounded-full border border-white/[0.07]" aria-hidden="true"></div>

        <a href="${SITE.youtube}" target="_blank" rel="noopener noreferrer" aria-label="Visit Steve's Teacher on YouTube" class="group absolute left-1/2 top-1/2 block w-[58%] -translate-x-1/2 -translate-y-1/2 -rotate-3 overflow-hidden rounded-[1.75rem] border border-white/15 bg-ink-800 shadow-[0_35px_90px_-20px_rgba(0,0,0,0.85)] transition duration-500 hover:rotate-0 hover:scale-[1.02] sm:rounded-[2.1rem]">
            <img src="/avatar.jpg" alt="Steve's Teacher channel logo" width="900" height="900" class="aspect-square w-full object-cover" fetchpriority="high" />
            <span class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-70" aria-hidden="true"></span>
        </a>

        <span class="animate-float absolute right-[2%] top-[52%] flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-ink-950 shadow-[0_14px_35px_-8px_rgba(245,197,66,0.6)] ring-4 ring-ink-950 sm:h-16 sm:w-16" style="animation-delay:-2.2s" aria-hidden="true">
            ${icons.play('ml-0.5 h-6 w-6 sm:h-7 sm:w-7')}
        </span>

        <div class="animate-float absolute left-0 top-[15%] flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/85 px-3.5 py-2.5 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:top-[10%] sm:px-4 sm:py-3" style="animation-delay:-0.8s">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gold text-ink-950">${icons.play('ml-0.5 h-4 w-4')}</span>
            <span>
                <span class="block font-display text-sm font-bold leading-tight text-white">${STATS[0].value} subscribers</span>
                <span class="block text-[11px] leading-tight text-white/60">and counting</span>
            </span>
        </div>

        <div class="animate-float-slow absolute right-0 top-[1%] flex items-center gap-2 rounded-full border border-white/10 bg-ink-800/85 px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/75 shadow-xl backdrop-blur-xl" style="animation-delay:-3s">
            <span class="h-1.5 w-1.5 rounded-full bg-brand-green"></span> Teaching since 2015
        </div>

        <div class="animate-float-slow absolute bottom-[1%] left-0 w-[13.5rem] rounded-2xl border border-white/10 bg-[#0a081d]/95 p-3.5 font-mono text-[11px] leading-relaxed shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:w-[15.5rem] sm:p-4 sm:text-xs" style="animation-delay:-3.8s" aria-hidden="true">
            <div class="mb-2.5 flex items-center gap-1.5">
                <span class="h-2 w-2 rounded-full bg-[#ff5f57]/80"></span>
                <span class="h-2 w-2 rounded-full bg-[#febc2e]/80"></span>
                <span class="h-2 w-2 rounded-full bg-[#28c840]/80"></span>
                <span class="ml-2 text-[10px] text-white/30">curiosity.ts</span>
            </div>
            <p><span class="text-[#c792ea]">while</span> <span class="text-white/40">(</span><span class="text-white">curious</span><span class="text-white/40">)</span> <span class="text-white/40">{</span></p>
            <p class="pl-4"><span class="text-brand-teal">learn</span><span class="text-white/40">();</span></p>
            <p><span class="text-white/40">}</span><span class="animate-blink ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-brand-gold"></span></p>
        </div>

        <div class="animate-float absolute bottom-[4%] right-0 hidden flex-col rounded-2xl border border-white/10 bg-ink-800/85 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex" style="animation-delay:-1.5s">
            <span class="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/60">On the channel</span>
            <span class="mt-1 font-display text-sm font-semibold text-white">Code · Tech · Life</span>
        </div>
    </div>
</div>`;

const hero = () => `
<section id="top" class="relative overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-44">
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_35%,black,transparent)]"></div>
        <div class="absolute -right-24 -top-28 h-[34rem] w-[34rem] rounded-full bg-brand-teal/[0.17] blur-[130px]"></div>
        <div class="absolute -left-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#5b3df5]/25 blur-[130px]"></div>
        <div class="absolute bottom-[-8rem] left-1/3 h-[24rem] w-[24rem] rounded-full bg-brand-gold/10 blur-[130px]"></div>
    </div>
    <div class="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div class="lg:col-span-7">
            <div class="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur">
                <span class="inline-flex items-center gap-2">
                    <span class="relative flex h-2 w-2">
                        <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-70"></span>
                        <span class="relative inline-flex h-2 w-2 rounded-full bg-brand-green"></span>
                    </span>
                    New videos every week
                </span>
                <span class="hidden h-3 w-px bg-white/15 min-[420px]:block"></span>
                <span class="hidden text-white/60 min-[420px]:inline">${STATS[0].value} subscribers</span>
            </div>
            <h1 class="mt-7 font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-white min-[400px]:text-5xl sm:text-6xl lg:text-[4.35rem] xl:text-[5rem]">
                Learn to code.<br />
                <span class="relative inline-block whitespace-nowrap text-brand-gold">Stay curious.
                    <svg class="absolute -bottom-2.5 left-0 h-3 w-full text-brand-teal sm:-bottom-4 sm:h-4" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M4 11c36-6 72-8 108-5 30 3 54 8 86 4 32-4 62-8 98-3" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
                    </svg>
                </span>
            </h1>
            <p class="mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                Hi, I'm Steve — a developer and teacher from South Africa. I make videos that make programming, tech and everything in between feel simple enough to try.
            </p>
            <div class="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="${SITE.subscribe}" target="_blank" rel="noopener noreferrer" class="group inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-gold px-6 py-3.5 text-[15px] font-semibold text-ink-950 shadow-[0_12px_40px_-12px_rgba(245,197,66,0.65)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffd35a] hover:shadow-[0_18px_45px_-12px_rgba(245,197,66,0.75)]">
                    ${icons.youtube('h-5 w-5')} Subscribe on YouTube
                    <span class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">${icons.arrowUpRight('h-4 w-4')}</span>
                </a>
                <a href="#series" class="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[15px] font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.07]">
                    Explore the series
                    <span class="transition-transform duration-300 group-hover:translate-y-0.5">${icons.arrowDown('h-4 w-4')}</span>
                </a>
            </div>
            <dl class="mt-11 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7">
                ${STATS.map(
                    (s) =>
                        `<div><dt class="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">${s.label}</dt><dd class="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">${s.value}</dd></div>`,
                ).join('')}
            </dl>
        </div>
        ${heroVisual()}
    </div>
</section>`;

/* ------------------------------------------------------------------ */
/*  Topic marquee                                                      */
/* ------------------------------------------------------------------ */

const marqueeItems = () =>
    MARQUEE_TOPICS.map(
        (topic) =>
            `<li class="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white/55 sm:text-xs"><span>${topic}</span><span class="text-brand-gold">✦</span></li>`,
    ).join('');

const marquee = () => `
<div class="marquee relative flex overflow-hidden border-y border-white/[0.07] bg-ink-900/60 py-5" aria-hidden="true">
    <div class="marquee-track flex w-max shrink-0 items-center">
        <ul class="flex items-center gap-8 pr-8">${marqueeItems()}</ul>
        <ul class="flex items-center gap-8 pr-8">${marqueeItems()}</ul>
    </div>
</div>`;

/* ------------------------------------------------------------------ */
/*  Series / playlists                                                 */
/* ------------------------------------------------------------------ */

const seriesCard = (s: Series, i: number) => `
<a href="${playlistUrl(s.playlistId)}" target="_blank" rel="noopener noreferrer"
    class="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)] hover:bg-white/[0.045]"
    style="--accent: ${s.accent}; --accent-soft: ${s.soft}; --accent-border: ${s.border}; --accent-glow: ${s.glow}; --reveal-delay: ${i * 60}ms"
    data-reveal>
    <span class="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" style="background: var(--accent-glow)" aria-hidden="true"></span>
    <span class="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
        ${icons[s.icon]('h-5 w-5')}
    </span>
    <span class="absolute right-6 top-6 font-mono text-[11px] tracking-widest text-white/60">${String(i + 1).padStart(2, '0')}</span>
    <h3 class="relative mt-5 font-display text-xl font-semibold tracking-tight text-white">${s.title}</h3>
    <p class="relative mt-2 flex-1 text-sm leading-relaxed text-white/55">${s.description}</p>
    <span class="relative mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent)]">
        Explore playlist
        <span class="transition-transform duration-300 group-hover:translate-x-1">${icons.arrowRight('h-4 w-4')}</span>
    </span>
</a>`;

const seriesSection = () => `
<section id="series" class="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
    <div class="pointer-events-none absolute -left-24 top-32 h-96 w-96 rounded-full bg-brand-teal/10 blur-[140px]" aria-hidden="true"></div>
    <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" data-reveal>
            <div class="max-w-2xl">
                <p class="inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-teal">
                    <span>01</span><span class="h-px w-8 bg-brand-teal/50"></span> Start here
                </p>
                <h2 class="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">What do you want to learn?</h2>
            </div>
            <p class="max-w-md text-base leading-relaxed text-white/55 lg:text-right">
                Eight tracks, one channel. Pick a topic and binge the playlist — each one is built to take you from “wait, what's a variable?” to actually shipping something.
            </p>
        </div>
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            ${SERIES.map((s, i) => seriesCard(s, i)).join('')}
        </div>
        <div class="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 text-sm text-white/60 sm:flex-row sm:items-center" data-reveal>
            <p><span class="text-white/80">Also on the channel:</span> ${EXTRA_TOPICS.join(' · ')}</p>
            <a href="${SITE.playlists}" target="_blank" rel="noopener noreferrer" class="group inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-teal transition hover:text-white">
                Browse all playlists <span class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">${icons.arrowUpRight('h-4 w-4')}</span>
            </a>
        </div>
    </div>
</section>`;

/* ------------------------------------------------------------------ */
/*  Featured videos                                                    */
/* ------------------------------------------------------------------ */

const featuredCard = (v: Video) => `
<a href="${watchUrl(v.id)}" target="_blank" rel="noopener noreferrer"
    class="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(13,11,36,0.06),0_24px_55px_-28px_rgba(13,11,36,0.3)] ring-1 ring-ink-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(13,11,36,0.06),0_34px_65px_-28px_rgba(13,11,36,0.4)] lg:col-span-7"
    data-reveal>
    <div class="relative aspect-video overflow-hidden bg-ink-900">
        <img src="${v.thumb}" alt="" width="1280" height="720" class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]" loading="lazy" />
        <div class="absolute inset-0 bg-gradient-to-t from-ink-950/45 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" aria-hidden="true"></div>
        <span class="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-brand-gold px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-950">
            ${icons.sparkle('h-3.5 w-3.5')} Most popular
        </span>
        <span class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink-950 shadow-2xl transition duration-300 group-hover:scale-110 group-hover:bg-brand-gold sm:h-[4.5rem] sm:w-[4.5rem]" aria-hidden="true">
            ${icons.play('ml-0.5 h-6 w-6 sm:h-7 sm:w-7')}
        </span>
    </div>
    <div class="flex flex-1 flex-col p-6 sm:p-7">
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-950/65">
            <span class="text-ink-950/80">${v.category}</span>
            <span class="h-1 w-1 rounded-full bg-ink-950/40" aria-hidden="true"></span>
            <span>${v.views}</span>
        </p>
        <h3 class="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-ink-950 sm:text-[1.75rem]">${v.title}</h3>
        <p class="mt-2.5 text-[15px] leading-relaxed text-ink-950/65">${v.description ?? ''}</p>
        <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950">
            Watch now <span class="transition-transform duration-300 group-hover:translate-x-1">${icons.arrowRight('h-4 w-4')}</span>
        </span>
    </div>
</a>`;

const sideCard = (v: Video, i: number) => `
<a href="${watchUrl(v.id)}" target="_blank" rel="noopener noreferrer"
    class="group flex flex-1 items-center gap-4 rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(13,11,36,0.06),0_16px_40px_-28px_rgba(13,11,36,0.3)] ring-1 ring-ink-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(13,11,36,0.06),0_26px_50px_-28px_rgba(13,11,36,0.4)] sm:gap-5 sm:p-4"
    data-reveal data-reveal-delay="${i * 90}ms">
    <span class="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-ink-900 sm:w-44 lg:w-36 xl:w-44">
        <img src="${v.thumb}" alt="" width="1280" height="720" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        <span class="absolute inset-0 flex items-center justify-center bg-ink-950/25 opacity-0 transition duration-300 group-hover:opacity-100" aria-hidden="true">
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink-950">${icons.play('ml-0.5 h-4 w-4')}</span>
        </span>
    </span>
    <span class="min-w-0 flex-1 py-1 pr-1">
        <span class="block font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.13em] text-ink-950/65">
            ${v.category} <span class="text-ink-950/45">·</span> <span class="whitespace-nowrap">${v.views}</span>
        </span>
        <span class="mt-1.5 line-clamp-2 block font-display text-base font-semibold leading-snug tracking-tight text-ink-950 sm:text-[17px]">${v.title}</span>
        <span class="mt-2.5 hidden items-center gap-1 text-xs font-semibold text-ink-950/70 transition group-hover:text-ink-950 sm:inline-flex">
            Watch video <span class="transition-transform duration-300 group-hover:translate-x-0.5">${icons.arrowRight('h-3.5 w-3.5')}</span>
        </span>
    </span>
</a>`;

const videosSection = () => `
<section id="videos" data-surface="light" class="relative scroll-mt-20 overflow-hidden bg-cream py-24 text-ink-950 sm:py-32">
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(13,11,36,0.09)_1px,transparent_1px)] [background-size:22px_22px] opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" aria-hidden="true"></div>
    <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-reveal>
            <div class="max-w-2xl">
                <p class="inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink-950/70">
                    <span class="text-ink-950">02</span><span class="h-px w-8 bg-ink-950/25"></span> Watch now
                </p>
                <h2 class="mt-4 font-display text-4xl font-bold tracking-tight text-ink-950 sm:text-5xl">Not sure where to start?</h2>
                <p class="mt-4 max-w-xl text-base leading-relaxed text-ink-950/65 sm:text-lg">These are the videos people keep coming back to. Hit play and see what clicks.</p>
            </div>
            <a href="${SITE.videos}" target="_blank" rel="noopener noreferrer" class="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-ink-800 md:self-auto">
                View all videos <span class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">${icons.arrowUpRight('h-4 w-4')}</span>
            </a>
        </div>
        <div class="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
            ${featuredCard(FEATURED_VIDEO)}
            <div class="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
                ${MORE_VIDEOS.map((v, i) => sideCard(v, i)).join('')}
            </div>
        </div>
    </div>
</section>`;

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */

const promptLine = (cmd: string) =>
    `<p class="text-white/60"><span class="text-brand-green">steve@stevesteacher</span><span class="text-white/45">:</span><span class="text-brand-teal">~</span><span class="text-white/45">$</span> <span class="text-white">${cmd}</span></p>`;

const aboutSection = () => `
<section id="about" class="relative scroll-mt-20 overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-32">
    <div class="pointer-events-none absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-brand-gold/10 blur-[140px]" aria-hidden="true"></div>
    <div class="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-6" data-reveal>
            <p class="inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-teal">
                <span>03</span><span class="h-px w-8 bg-brand-teal/50"></span> About
            </p>
            <h2 class="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Hey, I'm Steve<span class="text-brand-gold">.</span></h2>
            <div class="mt-6 space-y-5 text-base leading-relaxed text-white/65">
                <p>I'm a South African developer and teacher. I started making YouTube videos back in 2015, and what began as a few programming lessons has grown into <span class="text-white">900+ videos</span> on code, tech, money and language.</p>
                <blockquote class="rounded-r-2xl border-l-2 border-brand-gold bg-white/[0.03] py-4 pl-5 pr-4 text-white/80">
                    My goal is simple: make learning practical, honest and a little bit fun. No gatekeeping, no 10-minute intros — just the thing you need to know, shown clearly so you can go and build with it.
                </blockquote>
                <p>When I'm not teaching, I'm usually tinkering with Linux, building games, or uploading the odd gaming video and devlog for a change of pace.</p>
            </div>
            <div class="mt-8 flex flex-wrap items-center gap-3">
                <a href="${SITE.github}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/70 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white">${icons.github('h-4 w-4')} GitHub</a>
                <a href="${SITE.x}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/70 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white">${icons.x('h-4 w-4')} @stevesteacherYT</a>
                <a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/70 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white">${icons.discord('h-4 w-4')} Discord</a>
            </div>
        </div>

        <div class="lg:col-span-6" data-reveal data-reveal-delay="140ms">
            <div class="relative">
                <div class="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-teal/15 via-transparent to-brand-gold/15 blur-2xl" aria-hidden="true"></div>
                <div class="overflow-hidden rounded-2xl border border-white/10 bg-[#0a081d] shadow-[0_35px_85px_-25px_rgba(0,0,0,0.9)]">
                    <div class="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-4 py-3">
                        <span class="flex items-center gap-2" aria-hidden="true">
                            <span class="h-3 w-3 rounded-full bg-[#ff5f57]/80"></span>
                            <span class="h-3 w-3 rounded-full bg-[#febc2e]/80"></span>
                            <span class="h-3 w-3 rounded-full bg-[#28c840]/80"></span>
                        </span>
                        <span class="font-mono text-[11px] text-white/60">steve@stevesteacher: ~</span>
                        <span class="font-mono text-[10px] uppercase tracking-widest text-white/50">zsh</span>
                    </div>
                    <div class="space-y-4 p-5 font-mono text-[12.5px] leading-relaxed sm:p-6 sm:text-[13px]">
                        <div>
                            ${promptLine('whoami')}
                            <p class="mt-1 text-white/75">Steve — developer, teacher, full-time curious.</p>
                        </div>
                        <div>
                            ${promptLine('cat location.txt')}
                            <p class="mt-1 text-white/75">South Africa</p>
                        </div>
                        <div>
                            ${promptLine('ls topics/')}
                            <div class="mt-2 flex flex-wrap gap-1.5">
                                ${[
                                    'cpp/',
                                    'python/',
                                    'nim/',
                                    'lua/',
                                    'web-dev/',
                                    'linux/',
                                    'game-dev/',
                                    'finance/',
                                    'afrikaans/',
                                ]
                                    .map(
                                        (t) =>
                                            `<span class="rounded-md bg-brand-teal/10 px-2 py-0.5 text-brand-teal">${t}</span>`,
                                    )
                                    .join('')}
                            </div>
                        </div>
                        <div>
                            ${promptLine('youtube --stats')}
                            <p class="mt-1 text-white/75">${STATS[0].value} subscribers · ${STATS[1].value} videos · ${STATS[2].value} views</p>
                            <p class="text-white/60">teaching on YouTube since 2015</p>
                        </div>
                        <div class="flex items-center gap-1.5 pt-1 text-white/60">
                            <span class="text-brand-green">steve@stevesteacher</span><span class="text-white/45">:</span><span class="text-brand-teal">~</span><span class="text-white/45">$</span>
                            <span class="animate-blink inline-block h-4 w-2 bg-brand-gold" aria-hidden="true"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>`;

/* ------------------------------------------------------------------ */
/*  Membership callout                                                 */
/* ------------------------------------------------------------------ */

const membershipSection = () => `
<section id="membership" class="relative scroll-mt-24 pb-20 sm:pb-24">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
        <div class="relative isolate overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-6 sm:rounded-3xl sm:px-8 sm:py-7" data-reveal>
            <div class="pointer-events-none absolute -left-16 -top-20 -z-10 h-48 w-48 rounded-full bg-brand-gold/10 blur-3xl" aria-hidden="true"></div>
            <div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                <div class="flex items-start gap-4">
                    <span class="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-gold/25 bg-brand-gold/10 text-brand-gold sm:h-12 sm:w-12">
                        ${icons.heart('h-5 w-5')}
                    </span>
                    <div>
                        <p class="inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-teal">
                            <span>04</span><span class="h-px w-8 bg-brand-teal/50"></span> Membership
                        </p>
                        <h2 class="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">Enjoying the videos?</h2>
                        <p class="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/65">YouTube memberships are a simple way to support the channel — and you'll get access to members-only perks on YouTube too.</p>
                    </div>
                </div>
                <a href="${SITE.membership}" target="_blank" rel="noopener noreferrer" class="group inline-flex shrink-0 items-center justify-center gap-2 self-stretch rounded-full border border-brand-gold/40 bg-brand-gold/10 px-5 py-3 text-sm font-semibold text-brand-gold transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold hover:text-ink-950 sm:self-auto">
                    Become a member <span class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">${icons.arrowUpRight('h-4 w-4')}</span>
                </a>
            </div>
        </div>
    </div>
</section>`;

/* ------------------------------------------------------------------ */
/*  Community call to action                                           */
/* ------------------------------------------------------------------ */

const communitySection = () => `
<section id="community" class="relative scroll-mt-24 pb-24 pt-2 sm:pb-32">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-surface="light" class="relative isolate overflow-hidden rounded-[2rem] bg-brand-gold px-6 py-14 text-ink-950 sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-16 lg:py-20" data-reveal>
            <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(13,11,36,0.16)_1px,transparent_1px)] [background-size:20px_20px] opacity-50 [mask-image:linear-gradient(120deg,transparent_25%,black)]" aria-hidden="true"></div>
            <div class="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#ffe38a]/70 blur-3xl" aria-hidden="true"></div>
            <div class="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-[#dfa523]/70 blur-3xl" aria-hidden="true"></div>

            <div class="grid items-center gap-10 lg:grid-cols-12">
                <div class="lg:col-span-8">
                    <p class="inline-flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-950/75">
                        <span>05</span><span class="h-px w-8 bg-ink-950/30"></span> Join in
                    </p>
                    <h2 class="mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">Learning is better with company.</h2>
                    <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-950/75 sm:text-lg">Subscribe on YouTube for a new video every week, or jump into the Discord to ask questions, share your projects and hang out with other curious people.</p>
                    <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <a href="${SITE.subscribe}" target="_blank" rel="noopener noreferrer" class="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ink-950 px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_16px_35px_-14px_rgba(13,11,36,0.75)] transition duration-300 hover:-translate-y-0.5 hover:bg-ink-800">
                            ${icons.youtube('h-5 w-5')} Subscribe on YouTube
                        </a>
                        <a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-ink-950/20 px-6 py-3.5 text-[15px] font-semibold text-ink-950 transition duration-300 hover:border-ink-950 hover:bg-ink-950/[0.06]">
                            ${icons.discord('h-5 w-5')} Join the Discord
                        </a>
                    </div>
                </div>
                <div class="hidden justify-center lg:col-span-4 lg:flex" aria-hidden="true">
                    <div class="relative flex h-56 w-56 items-center justify-center">
                        <div class="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-ink-950/25"></div>
                        <svg class="animate-spin-reverse absolute inset-0 h-full w-full" viewBox="0 0 200 200">
                            <defs>
                                <path id="badge-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
                            </defs>
                            <text class="fill-ink-950 font-mono text-[10.5px] font-semibold uppercase" style="letter-spacing: 2.3px">
                                <textPath href="#badge-circle" startOffset="0">SUBSCRIBE · STAY CURIOUS · SUBSCRIBE · STAY CURIOUS · </textPath>
                            </text>
                        </svg>
                        <span class="flex h-24 w-24 items-center justify-center rounded-full bg-ink-950 text-brand-gold shadow-xl">
                            ${icons.play('ml-1 h-9 w-9')}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>`;

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

const socialLinks = [
    { label: 'YouTube', href: SITE.youtube, icon: 'youtube' },
    { label: 'Discord', href: SITE.discord, icon: 'discord' },
    { label: 'X (Twitter)', href: SITE.x, icon: 'x' },
    { label: 'GitHub', href: SITE.github, icon: 'github' },
    { label: 'Email', href: `mailto:${SITE.email}`, icon: 'mail' },
] as const;

const footerColumn = (title: string, links: { label: string; href: string; external?: boolean }[]) => `
<div>
    <h2 class="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">${title}</h2>
    <ul class="mt-4 space-y-3 text-sm">
        ${links
            .map(
                (l) =>
                    `<li><a href="${l.href}"${l.external ? ' target="_blank" rel="noopener noreferrer"' : ''} class="text-white/60 transition hover:text-white">${l.label}</a></li>`,
            )
            .join('')}
    </ul>
</div>`;

const footer = () => `
<footer class="relative border-t border-white/[0.07] bg-ink-950 pb-8 pt-16 sm:pt-20">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
        <div class="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div class="lg:col-span-5">
                <a href="#top" class="group inline-flex items-center gap-2.5" aria-label="Steve's Teacher — back to top">
                    ${brandMark('h-9 w-9 shrink-0 transition-transform duration-500 group-hover:-rotate-6', 'footer')}
                    ${wordmark()}
                </a>
                <p class="mt-5 max-w-sm text-sm leading-relaxed text-white/60">Videos that make code, tech and everyday life a little easier to understand. Made with care in South Africa.</p>
                <div class="mt-6 flex flex-wrap items-center gap-2">
                    ${socialLinks
                        .map(
                            (s) =>
                                `<a href="${s.href}"${s.href.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener noreferrer"'} aria-label="${s.label}" title="${s.label}" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07] hover:text-white">${icons[s.icon]('h-[18px] w-[18px]')}</a>`,
                        )
                        .join('')}
                </div>
            </div>
            <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                ${footerColumn('Explore', [
                    { label: 'Start here', href: '#series' },
                    { label: 'Watch now', href: '#videos' },
                    { label: 'About Steve', href: '#about' },
                    { label: 'Membership', href: '#membership' },
                    { label: 'Community', href: '#community' },
                ])}
                ${footerColumn(
                    'Learn',
                    SERIES.slice(0, 6).map((s) => ({
                        label: s.title,
                        href: playlistUrl(s.playlistId),
                        external: true,
                    })),
                )}
                ${footerColumn('Elsewhere', [
                    { label: 'YouTube', href: SITE.youtube, external: true },
                    { label: 'Discord', href: SITE.discord, external: true },
                    { label: 'X (Twitter)', href: SITE.x, external: true },
                    { label: 'GitHub', href: SITE.github, external: true },
                    { label: 'Odysee', href: SITE.odysee, external: true },
                    { label: 'Email', href: `mailto:${SITE.email}` },
                ])}
            </div>
        </div>
        <div class="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
            <p>© <span id="year">2026</span> Steve's Teacher. All rights reserved.</p>
            <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
                <p>Built with Vite &amp; Tailwind CSS</p>
                <a href="#top" class="group inline-flex items-center gap-1.5 font-medium text-white/55 transition hover:text-white">
                    Back to top <span class="transition-transform duration-300 group-hover:-translate-y-0.5">${icons.arrowUp('h-3.5 w-3.5')}</span>
                </a>
            </div>
        </div>
    </div>
</footer>`;

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export const renderPage = () => `
${header()}
<main id="main">
    ${hero()}
    ${marquee()}
    ${seriesSection()}
    ${videosSection()}
    ${aboutSection()}
    ${membershipSection()}
    ${communitySection()}
</main>
${footer()}`;
