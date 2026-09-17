import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { absoluteUrl } from "@/lib/paths";
import { getAllExcursionSlugs } from "@/data/excursions";
import { guides } from "@/data/guides";
import { comparisons } from "@/data/comparisons";
import { getAllSchedulePortSlugs, getVerifiedMonthKeys } from "@/data/schedules";
import { SCHEDULE_YEARS, portYearPath, portMonthPath } from "@/lib/schedule-utils";

export const dynamic = "force-static";

const NOINDEX_PATHS = new Set(["/privacy", "/terms"]);

const CORE_PAGES = [
  "/",
  "/shore-excursions",
  "/port-guide",
  "/your-day-ashore",
  "/cruise-planner",
  "/ship-schedules",
  "/about",
  "/contact",
  "/methodology",
  "/affiliate-disclosure",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const guidePages = guides.map((g) => `/${g.slug}`);
  const comparisonPages = comparisons.map((c) => `/${c.slug}`);
  const excursionPages = getAllExcursionSlugs().map((s) => `/excursions/${s}`);
  const schedulePages = [
    ...getAllSchedulePortSlugs().map((s) => `/ship-schedules/${s}`),
    ...getAllSchedulePortSlugs().flatMap((s) => SCHEDULE_YEARS.map((y) => portYearPath(s, y))),
    ...getAllSchedulePortSlugs().flatMap((s) =>
      getVerifiedMonthKeys(s).map((mk) => portMonthPath(s, mk)),
    ),
  ];

  const all = [
    ...CORE_PAGES,
    ...guidePages,
    ...comparisonPages,
    ...excursionPages,
    ...schedulePages,
  ].filter((path) => !NOINDEX_PATHS.has(path));

  return all.map((path) => ({
    url: absoluteUrl(SITE.url, path).replace(/\/?$/, "/"),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority:
      path === "/"
        ? 1
        : path === "/shore-excursions" || path === "/compare-mykonos-shore-excursions"
          ? 0.9
          : 0.7,
  }));
}
