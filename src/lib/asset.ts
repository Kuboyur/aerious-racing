/** Prefix a /public path with the deployment base path (GitHub Pages sub-path). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string) {
  if (!path || /^https?:\/\//.test(path)) return path;
  return `${basePath}${path}`;
}
