// Prefix a root-relative path with the site's base, so the site works from a subfolder
// (like GitHub Pages' /skillful/) as well as from the root of its own domain.
export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
