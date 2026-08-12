/**
 * Studio Content Data
 * 
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 * 
 * Platforms: 'youtube', 'blog', 'tiktok'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'TikTok',
        shape: 'phone', // Vertical phone
    },
    instagram: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📷',
        label: 'Instagram',
        shape: 'phone',
    },
    x: {
        color: '#000000',
        accentColor: '#14171A',
        icon: '𝕏',
        label: 'X (Twitter)',
        shape: 'monitor',
    },
    linkedin: {
        color: '#0077B5',
        accentColor: '#005E93',
        icon: 'in',
        label: 'LinkedIn',
        shape: 'monitor',
    },
    codrops: {
        color: '#0099FF',
        accentColor: '#0077CC',
        icon: '💧',
        label: 'Codrops',
        shape: 'monitor',
    },
};

// Sample content data - replace with real content later
const RAW_CONTENT_DATA = [
    // ============ YouTube Videos ============
    {
        id: 'yt-001',
        platform: 'youtube',
        title: 'Building CrewThread - An Open-Source X-inspired Platform',
        description: 'A deep dive into building a social platform with Next.js 14, MongoDB, and Gemini AI. Featuring a job marketplace and AI assistant.',
        url: 'https://crew-thread.vercel.app',
        date: '2026-06-15',
        views: '3.2K',
        duration: '18:45',
    },
    {
        id: 'yt-002',
        platform: 'youtube',
        title: 'OfficeBuddy Demo - AI-Powered Workplace Management',
        description: 'Showcasing the hybrid AI task-automation engine with Gemini 1.5 Flash and Document Q&A pipeline.',
        url: 'https://admin-system-frontend-qox8.vercel.app/',
        date: '2026-05-20',
        views: '1.5K',
        duration: '12:30',
    },
    {
        id: 'yt-003',
        platform: 'youtube',
        title: 'YouTube Playlist Duration Calculator',
        description: 'Instantly calculate YouTube playlist durations using Next.js 15 and the YouTube Data API v3.',
        url: 'https://github.com/sujalsharma02',
        date: '2026-04-10',
        views: '5.1K',
        duration: '8:15',
    },

    // ============ Blog Posts ============
    {
        id: 'blog-001',
        platform: 'blog',
        title: 'How I Built AI Cost Build with FastAPI and pgvector',
        description: 'An AI-powered BOQ-to-quotation platform built at Sotyn.ai. Leveraging Voyage AI embeddings and hybrid retrieval workflows.',
        url: 'https://github.com/sujalsharma02',
        date: '2026-03-12',
        readTime: '7 min',
    },
    {
        id: 'blog-002',
        platform: 'blog',
        title: 'Optimizing Resumes with Resumind and Gemini API',
        description: 'Building an AI-powered resume optimization platform that delivers ATS scoring and AI-generated rewrites.',
        url: 'https://github.com/sujalsharma02',
        date: '2026-02-05',
        readTime: '5 min',
    },
    {
        id: 'blog-003',
        platform: 'blog',
        title: 'Resume Analyzer - Client-Side AI with Puter.js',
        description: 'Running a full-stack AI resume analyzer entirely in the browser using Puter.js for auth, database, and AI.',
        url: 'https://resume-analyzer-mauve.vercel.app/',
        date: '2026-01-20',
        readTime: '8 min',
    },

    // ============ TikToks ============
    {
        id: 'tt-001',
        platform: 'tiktok',
        title: 'Would You Rather App UI 📱',
        description: 'Interactive Q&A web app built with React and Redux.',
        url: 'https://would-you-rather-app-rho.vercel.app',
        date: '2025-12-10',
        views: '12.4K',
        likes: '1.2K',
    }
];

const ytTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
