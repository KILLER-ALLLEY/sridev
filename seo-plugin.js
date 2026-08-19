/**
 * SEO Plugin — Static version for Srinath's AI Engineer portfolio.
 *
 * Generates structured data (JSON-LD), semantic HTML for crawlers,
 * and llms.txt for AI search engines — all from hardcoded content
 * (no Sanity CMS dependency).
 */

const SITE_URL = 'https://sri.dev';
const PERSON_NAME = 'Srinath';
const JOB_TITLE = 'AI Engineer';
const SITE_TITLE = 'Srinath | AI Engineer — Interactive 3D Portfolio';
const SITE_DESCRIPTION = 'AI Engineer specializing in LLMs, RAG pipelines, AI agents, and production ML systems. Explore an immersive 3D portfolio experience.';
const ABOUT_ME = 'I am an AI Engineer focused on building intelligent systems with large language models, retrieval-augmented generation, and autonomous AI agents. I design production-grade ML pipelines and craft developer tools that make AI accessible and reliable.';

const SKILLS = [
    'Python', 'LangChain', 'PyTorch', 'FastAPI', 'LLMs',
    'RAG', 'AI Agents', 'MLOps', 'Vector Databases', 'Prompt Engineering',
    'Transformers', 'Semantic Search'
];

const SOCIAL_LINKS = [
    'https://linkedin.com/in/srinath',
    'https://github.com/srinath',
    'https://x.com/srinath'
];

const PROJECTS = [
    {
        title: 'AI Research Assistant',
        description: 'Autonomous research agent that synthesizes information from multiple sources using RAG and chain-of-thought reasoning.',
        url: 'https://github.com/srinath',
        tech: ['Python', 'LangChain', 'ChromaDB', 'GPT-4']
    },
    {
        title: 'RAG Pipeline Engine',
        description: 'Production-grade retrieval-augmented generation system with hybrid search, re-ranking, and streaming responses.',
        url: 'https://github.com/srinath',
        tech: ['Python', 'FastAPI', 'Pinecone', 'Transformers']
    },
    {
        title: 'LLM Fine-Tuning Toolkit',
        description: 'End-to-end toolkit for fine-tuning open-source language models with LoRA and QLoRA on custom datasets.',
        url: 'https://github.com/srinath',
        tech: ['PyTorch', 'Hugging Face', 'PEFT', 'Weights & Biases']
    },
    {
        title: 'Multi-Agent Orchestrator',
        description: 'Framework for orchestrating multiple AI agents with shared memory, tool use, and collaborative problem-solving.',
        url: 'https://github.com/srinath',
        tech: ['Python', 'LangGraph', 'Redis', 'Docker']
    },
    {
        title: 'Semantic Search Platform',
        description: 'High-performance semantic search engine with vector embeddings, faceted filtering, and real-time indexing.',
        url: 'https://github.com/srinath',
        tech: ['Python', 'Weaviate', 'Sentence Transformers', 'FastAPI']
    },
    {
        title: 'MLOps Dashboard',
        description: 'End-to-end ML operations dashboard for monitoring model performance, drift detection, and automated retraining.',
        url: 'https://github.com/srinath',
        tech: ['Python', 'MLflow', 'Grafana', 'Kubernetes']
    }
];

const STUDIO_CONTENT = [
    { platform: 'blog', title: 'Building Reliable AI Agents in 2026', description: 'A deep dive into designing AI agents that handle edge cases gracefully and maintain reliability at scale.' },
    { platform: 'blog', title: 'RAG vs Fine-Tuning: When to Use What', description: 'Practical guide to choosing between retrieval-augmented generation and model fine-tuning for your use case.' },
    { platform: 'blog', title: 'Production ML Pipelines with FastAPI', description: 'How to build robust, scalable ML serving pipelines using FastAPI and modern Python tooling.' },
    { platform: 'blog', title: 'The Future of Semantic Search', description: 'Exploring hybrid search architectures that combine dense vectors with sparse retrieval for better results.' },
    { platform: 'youtube', title: 'AI Research Assistant — Full Build', description: 'Building an autonomous research agent from scratch with LangChain, RAG, and chain-of-thought reasoning.' },
    { platform: 'youtube', title: 'RAG Pipeline Deep Dive', description: 'Complete walkthrough of building a production RAG system with hybrid search and re-ranking.' },
    { platform: 'youtube', title: 'Fine-Tuning LLMs with LoRA', description: 'Step-by-step guide to fine-tuning open-source language models efficiently using LoRA adapters.' },
    { platform: 'youtube', title: 'Multi-Agent Systems Explained', description: 'How to build and orchestrate multiple AI agents that collaborate to solve complex problems.' },
];

const FAQ_LIST = [
    {
        question: 'What does Srinath specialize in?',
        answer: 'Srinath is an AI Engineer specializing in large language models (LLMs), retrieval-augmented generation (RAG), AI agents, and production ML systems. He builds intelligent applications that are reliable, scalable, and production-ready.'
    },
    {
        question: 'What technologies does Srinath work with?',
        answer: 'Srinath works primarily with Python, LangChain, PyTorch, FastAPI, and various vector databases. He has experience with transformer architectures, prompt engineering, MLOps tooling, and cloud deployment of ML systems.'
    },
    {
        question: 'How is this portfolio built?',
        answer: 'This portfolio is an immersive 3D web experience built with React, Three.js (React Three Fiber), GSAP animations, and custom GLSL shaders. It features a navigable 3D corridor with interactive rooms showcasing projects, skills, and content.'
    },
    {
        question: 'What is RAG (Retrieval-Augmented Generation)?',
        answer: 'RAG is a technique that enhances LLM responses by retrieving relevant context from external knowledge bases before generating answers. It combines the power of large language models with up-to-date, domain-specific information for more accurate and grounded responses.'
    },
    {
        question: 'How can I contact Srinath?',
        answer: 'You can reach Srinath through the Contact room in this 3D portfolio, via LinkedIn, GitHub, or X (Twitter). Links are available in the contact section of the portfolio.'
    }
];

/**
 * Build JSON-LD structured data for AI search engines and rich results.
 */
function buildJsonLd() {
    const graph = [];

    // Person
    graph.push({
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: PERSON_NAME,
        url: SITE_URL,
        jobTitle: JOB_TITLE,
        description: ABOUT_ME,
        knowsAbout: SKILLS,
        sameAs: SOCIAL_LINKS
    });

    // WebSite
    graph.push({
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        publisher: { '@id': `${SITE_URL}/#person` }
    });

    // ProfilePage
    graph.push({
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        mainEntity: { '@id': `${SITE_URL}/#person` },
        about: { '@id': `${SITE_URL}/#person` }
    });

    // FAQPage
    if (FAQ_LIST.length > 0) {
        graph.push({
            '@type': 'FAQPage',
            '@id': `${SITE_URL}/#faq`,
            mainEntity: FAQ_LIST.map(item => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.answer
                }
            }))
        });
    }

    // Projects ItemList
    if (PROJECTS.length > 0) {
        graph.push({
            '@type': 'ItemList',
            '@id': `${SITE_URL}/#projectslist`,
            name: `AI Engineering Projects by ${PERSON_NAME}`,
            description: 'Selected projects showcasing LLMs, RAG systems, AI agents, and production ML engineering.',
            numberOfItems: PROJECTS.length,
            itemListElement: PROJECTS.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                    '@type': 'CreativeWork',
                    name: p.title,
                    description: p.description,
                    url: p.url,
                    creator: { '@id': `${SITE_URL}/#person` },
                    keywords: p.tech.join(', ')
                }
            }))
        });
    }

    // Studio content
    STUDIO_CONTENT.forEach((s, idx) => {
        if (s.platform === 'youtube') {
            graph.push({
                '@type': 'VideoObject',
                '@id': `${SITE_URL}/#studio-item-${idx}`,
                name: s.title,
                description: s.description,
                author: { '@id': `${SITE_URL}/#person` }
            });
        } else if (s.platform === 'blog') {
            graph.push({
                '@type': 'Article',
                '@id': `${SITE_URL}/#studio-item-${idx}`,
                headline: s.title,
                description: s.description,
                author: { '@id': `${SITE_URL}/#person` }
            });
        }
    });

    return {
        '@context': 'https://schema.org',
        '@graph': graph
    };
}

/**
 * Build llms.txt content in clean Markdown for AI search engines.
 */
function buildLlmsTxt() {
    let content = `# ${SITE_TITLE}\n`;
    content += `> ${SITE_DESCRIPTION}\n\n`;

    content += `## Biography / About Me\n`;
    content += `${ABOUT_ME}\n\n`;

    content += `## Core Technologies & Skills\n`;
    content += `- ${SKILLS.join(', ')}.\n\n`;

    content += `## Selected Projects\n`;
    PROJECTS.forEach(p => {
        content += `- [${p.title}](${p.url}): ${p.description} (Tech: ${p.tech.join(', ')})\n`;
    });
    content += `\n`;

    content += `## Content & Publications\n`;
    STUDIO_CONTENT.forEach(s => {
        content += `- ${s.title} (${s.platform}): ${s.description}\n`;
    });
    content += `\n`;

    content += `## Frequently Asked Questions (FAQ)\n`;
    FAQ_LIST.forEach(item => {
        content += `- **${item.question}**\n`;
        content += `  ${item.answer}\n`;
    });

    return content;
}

export function generateSeoHtml() {
    const llmsContent = buildLlmsTxt();

    return {
        name: 'static-seo-plugin',

        // Serve llms.txt in development
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (req.url === '/llms.txt') {
                    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                    res.end(llmsContent);
                } else {
                    next();
                }
            });
        },

        // Inject SEO HTML and JSON-LD into index.html
        transformIndexHtml(html) {
            // Build semantic HTML for crawlers
            let seoHtml = `\n<div id="seo-content" class="sr-only-seo">\n`;
            seoHtml += `  <header>\n`;
            seoHtml += `    <h1>${SITE_TITLE}</h1>\n`;
            seoHtml += `    <p>${SITE_DESCRIPTION}</p>\n`;
            seoHtml += `  </header>\n`;

            seoHtml += `  <section id="about">\n`;
            seoHtml += `    <h2>About Me</h2>\n`;
            seoHtml += `    <p>${ABOUT_ME}</p>\n`;
            seoHtml += `    <a href="https://github.com/srinath">GitHub</a>\n`;
            seoHtml += `    <a href="https://linkedin.com/in/srinath">LinkedIn</a>\n`;
            seoHtml += `  </section>\n`;

            seoHtml += `  <section id="projects">\n    <h2>Projects</h2>\n    <ul>\n`;
            PROJECTS.forEach(p => {
                seoHtml += `      <li>\n        <h3>${p.title}</h3>\n        <p>${p.description}</p>\n        <a href="${p.url}">View Project</a>\n      </li>\n`;
            });
            seoHtml += `    </ul>\n  </section>\n`;

            seoHtml += `  <section id="studio">\n    <h2>Content & Publications</h2>\n    <ul>\n`;
            STUDIO_CONTENT.forEach(s => {
                seoHtml += `      <li>\n        <h3>${s.title} (${s.platform})</h3>\n        <p>${s.description}</p>\n      </li>\n`;
            });
            seoHtml += `    </ul>\n  </section>\n`;

            seoHtml += `  <section id="faq">\n`;
            seoHtml += `    <h2>Frequently Asked Questions (FAQ)</h2>\n`;
            FAQ_LIST.forEach(item => {
                seoHtml += `    <article>\n`;
                seoHtml += `      <h3>${item.question}</h3>\n`;
                seoHtml += `      <p>${item.answer}</p>\n`;
                seoHtml += `    </article>\n`;
            });
            seoHtml += `  </section>\n`;
            seoHtml += `</div>\n`;

            // Build JSON-LD
            const jsonLdSchemas = buildJsonLd();
            const jsonLdScript = `\n  <!-- Structured Data (JSON-LD) -->\n  <script type="application/ld+json">\n${JSON.stringify(jsonLdSchemas, null, 2)}\n  </script>\n`;

            let transformedHtml = html;

            // Inject JSON-LD before </head>
            transformedHtml = transformedHtml.replace('</head>', `${jsonLdScript}</head>`);

            // Replace existing seo-content or inject before </body>
            if (transformedHtml.includes('id="seo-content"')) {
                transformedHtml = transformedHtml.replace(
                    /<div id="seo-content" class="sr-only-seo">[\s\S]*?<\/div>/,
                    seoHtml
                );
            } else {
                transformedHtml = transformedHtml.replace('</body>', `${seoHtml}</body>`);
            }

            return transformedHtml;
        },

        // Emit llms.txt to build output
        generateBundle() {
            this.emitFile({
                type: 'asset',
                fileName: 'llms.txt',
                source: llmsContent
            });
        }
    };
}
