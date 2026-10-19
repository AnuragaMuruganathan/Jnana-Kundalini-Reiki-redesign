import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "@/i18n/config";

/** Old GoDaddy URLs mapped to the new routes, so existing links and search results keep working. */
const legacy: Record<string, string> = {
  "/about-me": "/en/about",
  "/my-articles": "/en/journal",
  "/healing": "/en/healing",
  "/jnana-kundalini-reiki": "/en/jnana-kundalini-reiki",
  "/retreats": "/en/retreats",
  "/faqs": "/ja/faqs",
  "/ホーム": "/ja",
  "/ヒーリング": "/ja/healing",
  "/プロフィール": "/ja/about",
  "/ジェナナクンダリーニレイキについて": "/ja/jnana-kundalini-reiki",
  "/リトリート": "/ja/retreats",
  "/ブログ": "/ja/journal",
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (/\.[a-z0-9]+$/i.test(pathname)) return;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  let path: string;
  try {
    path = decodeURIComponent(pathname).replace(/\/$/, "");
  } catch {
    path = pathname;
  }

  const url = req.nextUrl.clone();
  if (legacy[path]) {
    url.pathname = legacy[path];
    return NextResponse.redirect(url, 308);
  }
  const post = path.match(/^\/f\/([\w-]+)$/);
  if (post) {
    url.pathname = `/en/journal/${post[1]}`;
    return NextResponse.redirect(url, 308);
  }

  url.pathname = `/${pickLocale(req)}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

/** A language chosen on the site (remembered by the switcher) wins; otherwise the best Accept-Language match by q-value. */
function pickLocale(req: NextRequest): (typeof locales)[number] {
  const saved = req.cookies.get("NEXT_LOCALE")?.value;
  if (saved && (locales as readonly string[]).includes(saved)) return saved as (typeof locales)[number];
  const ranked = (req.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .sort((a, b) => b.q - a.q);
  const hit = ranked.find((r) => (locales as readonly string[]).includes(r.lang));
  return (hit?.lang as (typeof locales)[number]) ?? defaultLocale;
}

export const config = {
  matcher: ["/((?!_next|images).*)"],
};
