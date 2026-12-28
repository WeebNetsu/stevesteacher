import type { IconName } from './icons';

/**
 * Everything you're likely to edit lives in this file:
 * links, stats, series (playlists) and the featured videos.
 */

export const SITE = {
    name: "Steve's Teacher",
    handle: '@Stevesteacher',
    youtube: 'https://www.youtube.com/@Stevesteacher',
    subscribe: 'https://www.youtube.com/@Stevesteacher?sub_confirmation=1',
    membership: 'https://www.youtube.com/@Stevesteacher/join',
    videos: 'https://www.youtube.com/@Stevesteacher/videos',
    playlists: 'https://www.youtube.com/@Stevesteacher/playlists',
    discord: 'https://discord.gg/NGtD9s6',
    x: 'https://x.com/stevesteacherYT',
    github: 'https://github.com/WeebNetsu',
    odysee: 'https://odysee.com/$/invite/@stevesteacher:0',
    email: 'contact@stevesteacher.com',
} as const;

export const STATS = [
    { label: 'Subscribers', value: '19.2K' },
    { label: 'Videos', value: '900+' },
    { label: 'Total views', value: '4.3M+' },
] as const;

export const NAV_LINKS = [
    { label: 'Start here', href: '#series' },
    { label: 'Videos', href: '#videos' },
    { label: 'About', href: '#about' },
    { label: 'Support', href: '#membership' },
    { label: 'Community', href: '#community' },
] as const;

export const MARQUEE_TOPICS = [
    'C++',
    'Python',
    'Nim',
    'Lua',
    'Web development',
    'Linux',
    'Game development',
    'Financial literacy',
    'Afrikaans',
    'Tech & gaming',
] as const;

export interface Series {
    title: string;
    description: string;
    playlistId: string;
    icon: IconName;
    accent: string;
    soft: string;
    border: string;
    glow: string;
}

export const SERIES: Series[] = [
    {
        title: 'Python',
        description: 'Your first language, or your next one. From your very first print() to real projects.',
        playlistId: 'PLYBJzqz8zpWYHDS2qS-UstfWdQRLrbQ9L',
        icon: 'terminal',
        accent: '#f5c542',
        soft: 'rgba(245, 197, 66, 0.10)',
        border: 'rgba(245, 197, 66, 0.28)',
        glow: 'rgba(245, 197, 66, 0.20)',
    },
    {
        title: 'C++',
        description: 'The language behind games, engines and fast software — explained one step at a time.',
        playlistId: 'PLYBJzqz8zpWZkX3y8sl8Fbi4mRze4SiPw',
        icon: 'braces',
        accent: '#6cb6ff',
        soft: 'rgba(108, 182, 255, 0.10)',
        border: 'rgba(108, 182, 255, 0.28)',
        glow: 'rgba(108, 182, 255, 0.20)',
    },
    {
        title: 'Nim',
        description: 'A modern systems language with Python-like syntax. Includes a full crash course.',
        playlistId: 'PLYBJzqz8zpWaiGbFcSdlh08zlpe8Tl_Gh',
        icon: 'zap',
        accent: '#4ad295',
        soft: 'rgba(74, 210, 149, 0.10)',
        border: 'rgba(74, 210, 149, 0.28)',
        glow: 'rgba(74, 210, 149, 0.20)',
    },
    {
        title: 'Web development',
        description: 'HTML, CSS, JavaScript, React and Meteor — everything you need to build for the web.',
        playlistId: 'PLYBJzqz8zpWbsmFurxBg2Pm-mlBmJdXbh',
        icon: 'globe',
        accent: '#ff8a65',
        soft: 'rgba(255, 138, 101, 0.10)',
        border: 'rgba(255, 138, 101, 0.28)',
        glow: 'rgba(255, 138, 101, 0.20)',
    },
    {
        title: 'Linux & open source',
        description: 'Distros, tooling and daily-driving Linux without the headache.',
        playlistId: 'PLYBJzqz8zpWa1QMKnPqqTFcG2CbI9FM5p',
        icon: 'squareTerminal',
        accent: '#5fd4cc',
        soft: 'rgba(95, 212, 204, 0.10)',
        border: 'rgba(95, 212, 204, 0.28)',
        glow: 'rgba(95, 212, 204, 0.20)',
    },
    {
        title: 'Game development',
        description: 'Build games with Love2D and Lua, plus devlogs from projects I’m tinkering with.',
        playlistId: 'PLYBJzqz8zpWYip5ZkTMQiOkqya9Iiefm9',
        icon: 'gamepad',
        accent: '#b196ff',
        soft: 'rgba(177, 150, 255, 0.10)',
        border: 'rgba(177, 150, 255, 0.28)',
        glow: 'rgba(177, 150, 255, 0.20)',
    },
    {
        title: 'Financial literacy',
        description: 'A practical course on budgeting, saving and making your money behave.',
        playlistId: 'PLYBJzqz8zpWZsZMqv-Ns8s5yXA-wjMIuD',
        icon: 'chart',
        accent: '#b8e05a',
        soft: 'rgba(184, 224, 90, 0.10)',
        border: 'rgba(184, 224, 90, 0.28)',
        glow: 'rgba(184, 224, 90, 0.20)',
    },
    {
        title: 'Afrikaans',
        description: 'Learn Afrikaans the direct-method way — lessons taught in Afrikaans, not translated.',
        playlistId: 'PLYBJzqz8zpWY8PRYaKZgicKtOn3h5INIX',
        icon: 'languages',
        accent: '#ff8fb1',
        soft: 'rgba(255, 143, 177, 0.10)',
        border: 'rgba(255, 143, 177, 0.28)',
        glow: 'rgba(255, 143, 177, 0.20)',
    },
];

export interface Video {
    id: string;
    title: string;
    category: string;
    views: string;
    thumb: string;
    description?: string;
}

/** The big “most popular” video at the top of the Watch section. */
export const FEATURED_VIDEO: Video = {
    id: 'smupl8Rrvdc',
    title: 'How to use your own local AI in VSCode',
    category: 'AI · Developer tools',
    views: '71K views',
    thumb: '/videos/local-ai.jpg',
    description:
        'Set up a private coding assistant with LM Studio and VS Code — no subscription, no cloud, and nothing leaving your machine.',
};

/** The three smaller videos beside it. */
export const MORE_VIDEOS: Video[] = [
    {
        id: 'jYjxHzw3HZo',
        title: 'Best Open Source Discord Alternatives',
        category: 'Open source',
        views: '14K views',
        thumb: '/videos/discord-alternatives.jpg',
    },
    {
        id: 'R5ZOQov_mKo',
        title: 'Budgeting With Actual Budget',
        category: 'Personal finance',
        views: '7.5K views',
        thumb: '/videos/budgeting.jpg',
    },
    {
        id: 'n6R44lHYNBg',
        title: 'Full Nim Programming Crash Course: Beginner to Advanced',
        category: 'Programming',
        views: '6.3K views',
        thumb: '/videos/nim-crash-course.jpg',
    },
];

export const EXTRA_TOPICS = [
    'React',
    'Meteor',
    'PHP',
    'Docker',
    'Flask',
    'Roblox',
    'Tkinter',
    'Kdenlive',
    'Gaming',
] as const;

export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const playlistUrl = (id: string) => `https://www.youtube.com/playlist?list=${id}`;
