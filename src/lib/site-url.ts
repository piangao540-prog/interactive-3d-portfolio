/**
 * 站点地址：优先显式配置，其次使用 Vercel 注入的域名，最后回退本地。
 * Vercel 的 VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL 不带协议。
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}
