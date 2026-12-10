import { SITE_URL, NOINDEX } from '@/lib/site';

import type { MetadataRoute } from 'next';

// Search engines and the crawlers behind AI assistants are all welcome: being quoted in an answer is how
// many buyers will first meet Resolute. Only the form endpoint is off limits.
// (A crawler that has its own group ignores the "*" group, so each one repeats the rules.)
const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',          // OpenAI / ChatGPT
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot',      // Anthropic / Claude
  'PerplexityBot', 'Perplexity-User',                  // Perplexity
  'Google-Extended', 'GoogleOther',                    // Gemini and Google AI
  'Applebot', 'Applebot-Extended',                     // Apple
  'Bingbot', 'DuckAssistBot', 'MistralAI-User', 'Meta-ExternalAgent', 'CCBot', 'cohere-ai', 'Amazonbot',
];

export default function robots(): MetadataRoute.Robots {
  if (NOINDEX) return { rules: [{ userAgent: '*', disallow: '/' }] };
  const open = { allow: '/', disallow: ['/api/'] };
  return {
    rules: [{ userAgent: '*', ...open }, ...AI_CRAWLERS.map((userAgent) => ({ userAgent, ...open }))],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
