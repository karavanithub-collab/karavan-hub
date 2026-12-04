import { MetadataRoute } from 'next';

// A crawler follows only the group that names it, so the closed folders are repeated for the named AI crawlers (2 Dec).
const closed = ['/api/', '/admin/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: closed },
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'PerplexityBot', 'Applebot-Extended'],
        allow: '/',
        disallow: closed,
      },
    ],
    sitemap: 'https://www.karavanhub.com/sitemap.xml',
  };
}
