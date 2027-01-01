// ‎/go/<סרטון>/<מקור> – סופר את הלחיצה ומעביר ליוטיוב.
import { VIDEOS, findSource, youtubeUrl } from "../lib/videos.mjs";
import { record } from "../lib/clicks.mjs";

// וואטסאפ, פייסבוק וכו' פותחים כל קישור בעצמם כדי להכין תצוגה מקדימה. אלה לא צופים.
// (Cubot הוא דגם של טלפון, לא בוט.)
const BOT = /(?<!cu)bot\b|crawl|spider|preview|facebookexternalhit|facebookcatalog|meta-external|^whatsapp\/|slack|embedly|curl\/|wget|python-|headless/i;

const NO_STORE = { "cache-control": "no-store", "x-robots-tag": "noindex" };
const redirect = (location) => new Response(null, { status: 302, headers: { ...NO_STORE, location } });

function previewPage(video, url) {
  const image = new URL(video.image, url).href;
  const [width, height] = video.imageSize ?? [1280, 720];
  const title = video.preview ?? `${video.title} 🌞 שיר ילדים | סאני`;
  const subtitle = video.subtitle ?? "לצפייה בשיר";
  return new Response(
    `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>${title}</title>
<meta property="og:type" content="website"><meta property="og:site_name" content="סאני">
<meta property="og:title" content="${title}"><meta property="og:description" content="${subtitle}">
<meta property="og:url" content="${url.origin}${url.pathname}"><meta property="og:image" content="${image}">
<meta property="og:image:width" content="${width}"><meta property="og:image:height" content="${height}">
<meta name="twitter:card" content="summary_large_image"></head>
<body><a href="${youtubeUrl(video)}">${title}</a></body></html>`,
    { headers: { ...NO_STORE, "content-type": "text/html; charset=utf-8" } },
  );
}

export default async (req, context) => {
  const url = new URL(req.url);
  const [, , slug, ...rest] = url.pathname.toLowerCase().split("/");
  const video = VIDEOS.find((v) => v.slug === slug);
  if (!video) return redirect("/");

  const source = findSource(rest.filter(Boolean).join("/"), video.slug);
  if (BOT.test(req.headers.get("user-agent") ?? "")) return previewPage(video, url);

  const prefetch = /prefetch|prerender/i.test(req.headers.get("sec-purpose") ?? req.headers.get("purpose") ?? "");
  if (source && req.method === "GET" && !prefetch) {
    // הספירה רצה ברקע: הצופה לא מחכה לה, ותקלה בה לא חוסמת את הסרטון.
    context.waitUntil(record(context, video.slug, source.id).catch((e) => console.error("click not saved", e)));
  }
  return redirect(youtubeUrl(video));
};

export const config = { path: "/go/*", method: ["GET", "HEAD"] };
