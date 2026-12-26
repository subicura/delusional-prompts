const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => base + (path.startsWith('/') ? path : `/${path}`);
export const repo = 'https://github.com/subicura/delusional-prompts';
