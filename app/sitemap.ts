import type { MetadataRoute } from "next";
import { languages, localeMeta } from "@/components/i18n";

const baseUrl = "https://koamerica.org";
const routes = ["", "about", "mission", "services", "advocacy", "donate", "community", "contact", "events", "news", "dictionary", "contribute", "translation", "collaborate", "community/board", "changelog"];

function localizedUrl(lang: string, route: string) {
  return `${baseUrl}/${lang}${route ? `/${route}` : ""}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = languages.flatMap((lang) =>
    routes.map((route) => ({
      url: localizedUrl(lang, route),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          languages.map((alternate) => [localeMeta[alternate].htmlLang, localizedUrl(alternate, route)]),
        ),
      },
    })),
  );
  return [...publicRoutes, { url: localizedUrl("en", "audit") }];
}
