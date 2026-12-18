import { COMPANY } from "@/lib/content";
import { isProduction } from "@/lib/seo";
export default function robots() {
  return {
    rules: isProduction
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    ...(isProduction ? { sitemap: COMPANY.url + "/sitemap.xml" } : {}),
  };
}
