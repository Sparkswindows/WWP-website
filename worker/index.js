// Cloudflare Workers entry: serves the built site from dist/ and handles the quote form.
import { onRequestPost } from '../functions/api/quote.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname.replace(/\/$/, '') === '/api/quote') {
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
      return onRequestPost({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
