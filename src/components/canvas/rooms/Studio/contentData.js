/**
 * Studio Content Data — Srinath's AI Engineering Content
 *
 * Each item is displayed on a monitor in the studio tower.
 * Platforms: 'youtube', 'blog', 'tiktok'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv',
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor',
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'TikTok',
        shape: 'phone',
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

const RAW_CONTENT_DATA = [
    // ============ YouTube / Demo Videos ============
    {
        id: 'yt-001',
        platform: 'youtube',
        title: 'Building an AI Research Assistant from Scratch',
        description: 'Full walkthrough of building an autonomous research agent using LangChain, RAG, and GPT-4 that crawls papers and generates summaries.',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-06-15',
        views: '3.2K',
        duration: '25:10',
    },
    {
        id: 'yt-002',
        platform: 'youtube',
        title: 'RAG Pipeline Deep Dive — From Zero to Production',
        description: 'Complete guide to building production-grade RAG pipelines with vector databases, chunking strategies, and hybrid search.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-05-20',
        views: '2.8K',
        duration: '32:45',
    },
    {
        id: 'yt-003',
        platform: 'youtube',
        title: 'Fine-tuning LLMs for Code Review',
        description: 'How I trained a model to catch bugs and security issues in pull requests.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-04-10',
        views: '1.9K',
        duration: '18:30',
    },
    {
        id: 'yt-004',
        platform: 'youtube',
        title: 'AI Agents Architecture Patterns',
        description: 'ReAct, Plan-and-Execute, and multi-agent orchestration patterns explained.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-03-22',
        views: '4.1K',
        duration: '22:15',
    },
    {
        id: 'yt-005',
        platform: 'youtube',
        title: 'Vector Database Showdown',
        description: 'Pinecone vs ChromaDB vs Weaviate — benchmarks and real-world comparison.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-02-15',
        views: '5.6K',
        duration: '20:00',
    },
    {
        id: 'yt-006',
        platform: 'youtube',
        title: 'Deploying ML Models with FastAPI',
        description: 'Production patterns for serving ML models — batching, caching, and monitoring.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-01-28',
        views: '3.4K',
        duration: '15:45',
    },
    {
        id: 'yt-007',
        platform: 'youtube',
        title: 'Prompt Engineering Masterclass',
        description: 'Advanced prompting techniques — chain of thought, few-shot, and self-consistency.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-12-20',
        views: '7.2K',
        duration: '28:30',
    },
    {
        id: 'yt-008',
        platform: 'youtube',
        title: 'Building with LangChain & LangGraph',
        description: 'From simple chains to complex agent workflows with state management.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-11-15',
        views: '2.1K',
        duration: '24:00',
    },

    // ============ Blog Posts ============
    {
        id: 'blog-001',
        platform: 'blog',
        title: 'The State of AI Agents in 2026',
        description: 'A deep dive into how autonomous AI agents have evolved — from simple chatbots to complex multi-step reasoning systems that ship real products.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-07-01',
        readTime: '8 min',
    },
    {
        id: 'blog-002',
        platform: 'blog',
        title: 'RAG vs Fine-tuning: When to Use What',
        description: 'A practical guide to choosing between retrieval-augmented generation and model fine-tuning.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-05-10',
        readTime: '12 min',
    },
    {
        id: 'blog-003',
        platform: 'blog',
        title: 'Production ML Pipeline Patterns',
        description: 'Lessons learned from deploying AI systems that serve thousands of requests daily.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-03-15',
        readTime: '10 min',
    },
    {
        id: 'blog-004',
        platform: 'blog',
        title: 'Building Reliable AI Products',
        description: 'How to handle hallucinations, edge cases, and failure modes in production LLM apps.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-01-20',
        readTime: '7 min',
    },
    {
        id: 'blog-005',
        platform: 'blog',
        title: 'The MLOps Stack I Actually Use',
        description: 'My opinionated guide to MLOps tooling — from experiment tracking to model serving.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-12-01',
        readTime: '9 min',
    },
    {
        id: 'blog-006',
        platform: 'blog',
        title: 'Evaluating LLM Applications',
        description: 'Beyond BLEU scores — practical evaluation frameworks for AI products.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-11-05',
        readTime: '11 min',
    },
    {
        id: 'blog-007',
        platform: 'blog',
        title: 'Semantic Search Deep Dive',
        description: 'Embedding models, vector similarity, and building search that understands intent.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-10-15',
        readTime: '8 min',
    },
    {
        id: 'blog-008',
        platform: 'blog',
        title: 'AI Engineering vs ML Engineering',
        description: 'What sets AI engineering apart and why it matters for product teams.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-09-20',
        readTime: '6 min',
    },

    // ============ Short-form Content ============
    {
        id: 'tt-001',
        platform: 'tiktok',
        title: 'AI Agent in 60 seconds ⚡',
        description: 'Watch me build a simple AI agent with LangChain in under a minute.',
        frontTexture: '/textures/studio/phonefront_followmeontiktok.webp',
        paintedFrontTexture: '/textures/studio/phonefront_followmeontiktok_painted.webp',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-07-10',
        views: '12.5K',
        likes: '1.8K',
    },
    {
        id: 'tt-002',
        platform: 'tiktok',
        title: 'RAG explained simply 🧠',
        description: 'Retrieval-Augmented Generation in 30 seconds',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-06-25',
        views: '18.2K',
        likes: '2.4K',
    },
    {
        id: 'tt-003',
        platform: 'tiktok',
        title: 'When the model finally works 🎉',
        description: 'The satisfaction of a successful fine-tuning run',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-05-30',
        views: '25.1K',
        likes: '3.9K',
    },
    {
        id: 'tt-004',
        platform: 'tiktok',
        title: 'Day in the life: AI Engineer 🤖',
        description: 'What I actually do as an AI engineer',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-04-18',
        views: '31.4K',
        likes: '4.2K',
    },
    {
        id: 'tt-005',
        platform: 'tiktok',
        title: 'Prompt engineering tips 💡',
        description: '3 prompting tricks that changed everything',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-03-05',
        views: '42.8K',
        likes: '5.7K',
    },
    {
        id: 'tt-006',
        platform: 'tiktok',
        title: 'Vector DB in 30 seconds 📊',
        description: 'What is a vector database and why you need one',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-02-10',
        views: '15.3K',
        likes: '2.0K',
    },
    {
        id: 'tt-007',
        platform: 'tiktok',
        title: 'This model took 3 days to train 💀',
        description: 'Was it worth it? Absolutely.',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2026-01-15',
        views: '28.7K',
        likes: '3.8K',
    },
    {
        id: 'tt-008',
        platform: 'tiktok',
        title: 'AI tools I use daily 🛠️',
        description: 'My essential AI engineering toolkit',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-12-20',
        views: '19.6K',
        likes: '2.6K',
    },
    {
        id: 'tt-009',
        platform: 'tiktok',
        title: 'Embeddings visualized ✨',
        description: 'What embeddings actually look like in high dimensions',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-11-28',
        views: '22.3K',
        likes: '3.1K',
    },
    {
        id: 'tt-010',
        platform: 'tiktok',
        title: 'LLM hallucinations explained 🤔',
        description: 'Why AI makes stuff up and how to fix it',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-11-10',
        views: '35.9K',
        likes: '4.8K',
    },
    {
        id: 'tt-011',
        platform: 'tiktok',
        title: 'Chain of Thought magic 🪄',
        description: 'One prompting trick that 10x-ed my results',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-10-25',
        views: '27.1K',
        likes: '3.5K',
    },
    {
        id: 'tt-012',
        platform: 'tiktok',
        title: 'AI agent debugging 🐛',
        description: 'When your agent decides to go rogue',
        thumbnail: null,
        url: 'https://github.com/srinath',
        date: '2025-10-08',
        views: '33.2K',
        likes: '4.4K',
    },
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
