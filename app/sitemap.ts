import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacidad", "/terminos", "/aviso-legal"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date()
  }));
}
