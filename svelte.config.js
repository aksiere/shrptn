import cloudflare from '@sveltejs/adapter-cloudflare'
import vercel from '@sveltejs/adapter-vercel'

// Vercel sets VERCEL=1 during its builds, so it keeps building for Vercel as before.
// Everywhere else (`npm run deploy`) builds for Cloudflare Workers, configured in wrangler.jsonc.
const adapter = process.env.VERCEL ? vercel() : cloudflare()

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter
	}
}

export default config
