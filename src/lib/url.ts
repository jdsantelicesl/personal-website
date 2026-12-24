// Prefixes a site path with the base path from astro.config.mjs, so links work
// whether the site is served at the domain root or under /personal-website/.
export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
