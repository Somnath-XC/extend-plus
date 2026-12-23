/**
 * Links to pages that live in the main BuyBack Guarantee app (check, register, my orders, terms…).
 * This project only serves the Extend+ page, so every other page is reached on the main site.
 *
 * VITE_MAIN_SITE_URL: the main app's root, e.g. https://www.xtracover.com/buyback-guarantee
 * Default "/buyback-guarantee" works when both apps are served from the same domain.
 */
export const MAIN_SITE_URL = (import.meta.env.VITE_MAIN_SITE_URL || "/buyback-guarantee").replace(/\/+$/, "");

/** "/check" -> "<main site>/check". Absolute URLs are returned unchanged. */
export const siteHref = (path: string) => (/^https?:\/\//.test(path) ? path : `${MAIN_SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);
