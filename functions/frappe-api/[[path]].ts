/**
 * Cloudflare Pages Edge Proxy Function (`functions/frappe-api/[[path]].ts`)
 *
 * This edge function is automatically deployed by Cloudflare Pages to handle any requests matching `/frappe-api/*`.
 * It replicates the local Vite development proxy (`vite dev`) for live demo deployments on Cloudflare Pages by:
 * 1. Intercepting `/frappe-api/*` requests and determining the target Frappe origin from `X-Frappe-Site-URL` or `FRAPPE_TARGET` env.
 * 2. Proxying the request directly to the Frappe CRM server without CORS issues.
 * 3. Rewriting `Set-Cookie` headers so session cookies bind securely to your Cloudflare Pages domain (*.pages.dev).
 */

interface Env {
	FRAPPE_TARGET?: string;
}

export const onRequest: PagesFunction<Env> = async (context) => {
	const { request, env } = context;
	const url = new URL(request.url);

	// 1. Determine target Frappe origin (header takes priority, fallback to env or default)
	const siteUrlHeader = request.headers.get('x-frappe-site-url');
	let frappeTarget = env.FRAPPE_TARGET || 'https://frappe.localhost';

	if (siteUrlHeader) {
		try {
			const candidate = new URL(siteUrlHeader.trim());
			if (['http:', 'https:'].includes(candidate.protocol)) {
				frappeTarget = candidate.origin;
			}
		} catch {
			// Fallback to default/env frappeTarget
		}
	}

	// 2. Strip `/frappe-api` from path (e.g. /frappe-api/api/method/login -> /api/method/login)
	const targetPath = url.pathname.replace(/^\/frappe-api/, '') + url.search;
	const targetUrl = new URL(targetPath, frappeTarget);

	// If target is localhost/loopback on a public cloud deployment, return a mock "Guest" status immediately
	// so the frontend transitions directly to the ConnectionScreen without throwing 403 / network errors.
	if (/^(frappe\.localhost|localhost|127\.0\.0\.1|::1)(:[0-9]+)?$/i.test(targetUrl.host)) {
		if (url.pathname.includes('get_logged_user')) {
			return new Response(JSON.stringify({ message: 'Guest' }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			});
		}
		return new Response(
			JSON.stringify({
				exc_type: 'LocalhostNotAccessible',
				message: 'Cannot proxy to localhost from a cloud deployment. Please enter a publicly accessible HTTPS Frappe URL.',
			}),
			{
				status: 400,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}

	// 3. Prepare headers for the proxied request
	const proxiedHeaders = new Headers();
	for (const [key, value] of request.headers.entries()) {
		const lower = key.toLowerCase();
		// Skip Cloudflare internal headers, Host, Origin, Referer, and x-frappe-site-url
		// Setting Host manually inside Workers fetch() or forwarding cf-* headers triggers 403 Forbidden / WAF blocks.
		if (
			lower.startsWith('cf-') ||
			lower.startsWith('x-forwarded-') ||
			lower === 'cdn-loop' ||
			lower === 'host' ||
			lower === 'origin' ||
			lower === 'referer' ||
			lower === 'x-frappe-site-url'
		) {
			continue;
		}
		proxiedHeaders.set(key, value);
	}
	if (!proxiedHeaders.has('x-requested-with')) {
		proxiedHeaders.set('X-Requested-With', 'XMLHttpRequest');
	}

	// 4. Forward request to Frappe
	const proxiedRequest = new Request(targetUrl.toString(), {
		method: request.method,
		headers: proxiedHeaders,
		body: ['GET', 'HEAD'].includes(request.method) ? undefined : request.body,
		redirect: 'follow',
	});

	try {
		const response = await fetch(proxiedRequest);

		// 5. Rewrite response headers (specifically Set-Cookie for your Cloudflare domain)
		const responseHeaders = new Headers(response.headers);
		const setCookies = responseHeaders.getSetCookie?.() || [];

		if (setCookies.length > 0) {
			responseHeaders.delete('Set-Cookie');
			for (const cookie of setCookies) {
				// Strip existing Domain=... so cookie binds to your Cloudflare Pages domain (*.pages.dev)
				let rewrittenCookie = cookie.replace(/;\s*Domain=[^;]+/gi, '');
				// Ensure secure HTTPS cookie attributes
				if (!/;\s*Secure\b/i.test(rewrittenCookie)) {
					rewrittenCookie += '; Secure';
				}
				if (/;\s*SameSite=None\b/i.test(rewrittenCookie)) {
					rewrittenCookie = rewrittenCookie.replace(/;\s*SameSite=None\b/gi, '; SameSite=Lax');
				}
				responseHeaders.append('Set-Cookie', rewrittenCookie);
			}
		}

		return new Response(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers: responseHeaders,
		});
	} catch (err) {
		return new Response(
			JSON.stringify({
				message: `Gateway Error: Failed to reach Frappe target (${frappeTarget}). Ensure the site is accessible over HTTPS.`,
				error: err instanceof Error ? err.message : String(err),
			}),
			{
				status: 502,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
