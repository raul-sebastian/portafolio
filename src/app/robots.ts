import type { MetadataRoute } from "next";
import { perfil } from "@/content";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${perfil.sitio}/sitemap.xml`,
  };
}
