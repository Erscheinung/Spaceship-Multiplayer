import vercel from '@sveltejs/adapter-vercel';
import pages from '@sveltejs/adapter-static';

// Vercel is the full game. `npm run build:pages` makes a static copy that runs
// from a subfolder, such as GitHub Pages; it has no server, so no TURN relay.
const base = process.env.PAGES_BASE ?? '';
export default { kit: process.env.PAGES_BASE !== undefined ? { adapter: pages({ pages: 'build-pages', assets: 'build-pages', fallback: 'index.html', strict: false }), paths: { base } } : { adapter: vercel({ runtime: 'nodejs22.x' }) } };
