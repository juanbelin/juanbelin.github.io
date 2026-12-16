import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Robots.txt requires a configured site URL.');
  const aiCrawlers = [
    'GPTBot', 'ChatGPT-User', 'ClaudeBot', 'anthropic-ai', 'CCBot',
    'Applebot-Extended', 'Bytespider', 'PerplexityBot', 'Meta-ExternalAgent', 'Diffbot',
  ];
  const aiRules = aiCrawlers.map(bot => `User-agent: ${bot}\nDisallow: /\n`).join('\n');
  return new Response(`User-agent: *\nAllow: /\n\n${aiRules}\nSitemap: ${new URL('/sitemap.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
