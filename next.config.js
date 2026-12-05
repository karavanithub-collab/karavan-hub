// The preview server on this Mac needs 'unsafe-eval' for live reload. The live site never gets it.
const isDev = process.env.NODE_ENV !== 'production'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't announce which framework runs the site.
  poweredByHeader: false,
  // Local preview only: lets another computer on the home network load the dev site (set by run-dev.sh). Empty everywhere else.
  allowedDevOrigins: process.env.DEV_ORIGINS ? process.env.DEV_ORIGINS.split(',') : [],
  typescript: {
    ignoreBuildErrors: true,
  },
  // No page loads a picture from another site, so the picture resizer accepts none (2 Dec security pass).
  // Add a host here only when a page really needs one.
  images: {
    remotePatterns: [],
  },
  // Every old address goes straight to its new page (plans/2026-11-07_redirect-map.md, section 5). No chains.
  async redirects() {
    const automation = '/services/automation';
    return [
      // Old AI pages: all four become the automation service
      { source: '/ai-solutions', destination: automation, permanent: true },
      { source: '/ai-agents', destination: automation, permanent: true },
      { source: '/rag-systems', destination: automation, permanent: true },
      { source: '/custom-chatbots', destination: automation, permanent: true },

      // Old IT page: the services overview
      { source: '/it-solutions', destination: '/services', permanent: true },

      // Case studies: the Work page did not exist when the map was written; it is where the work lives now
      { source: '/case-studies', destination: '/work', permanent: true },

      // Insights: back on the site since 4 Dec 2026 (src/app/insights), at the old addresses, so nothing redirects here any more.

      // Free fix: retired, the free call replaces it
      { source: '/free-fix', destination: '/contact', permanent: true },
      { source: '/free-fix/thanks', destination: '/contact', permanent: true },

      // Legacy paths from before 2026, pointed straight at the final page (no chains)
      // The second old article is held (not rewritten onto the site yet): same redirect as before 4 Dec.
      { source: '/insights/llm-personal-admin', destination: '/services/automation', permanent: true },
      { source: '/blog', destination: '/insights', permanent: true },
      { source: '/blog/:slug', destination: '/insights', permanent: true },
      { source: '/company', destination: '/about', permanent: true },
      { source: '/portfolio', destination: '/work', permanent: true },

      // Internal preview routes, deleted at launch
      { source: '/old-home', destination: '/', permanent: true },
      { source: '/v2', destination: '/', permanent: true },
      { source: '/v3', destination: '/', permanent: true },
      { source: '/v3-deck', destination: '/', permanent: true },
      { source: '/compare', destination: '/', permanent: true },
      { source: '/fonts', destination: '/', permanent: true },
      { source: '/photos', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // No other site may show ours inside a frame (the old /compare preview page needed SAMEORIGIN; it is gone).
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // Only our own scripts and Vercel's visitor counter. Google Analytics is not on the site, so it is not allowed here.
              `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://va.vercel-scripts.com`,
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' data:",
              "img-src 'self' data: blob: https:",
              `connect-src 'self' https://vitals.vercel-insights.com${isDev ? ' ws: wss:' : ''}`,
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
            ].join('; '),
          },
        ],
      },
    ];
  },
}

module.exports = nextConfig
