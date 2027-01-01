import { getStore } from "@netlify/blobs";
import { findSource } from "./videos.mjs";

// גרסאות ניסיון נספרות בנפרד, כדי שבדיקות לא יתערבבו בנתונים האמיתיים.
const store = (context) =>
  getStore(context.deploy?.context === "production" ? "clicks" : "clicks-preview");

const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem", year: "numeric", month: "2-digit", day: "2-digit" });
export const today = (now = new Date()) => day.format(now);

// כל לחיצה היא רשומה ריקה עם שם ייחודי, ולכן לחיצות בו-זמניות לא דורסות זו את זו.
// נשמרים רק סרטון, מקור ותאריך. לא נשמר שום פרט על מי שלחץ.
export const record = (context, slug, source) =>
  store(context).set(`${slug}/${source}/${today()}/${crypto.randomUUID()}`, "1");

// { slug: { source: { "2026-12-30": 4 } } }
export async function counts(context) {
  const out = {};
  for await (const page of store(context).list({ paginate: true })) {
    for (const { key } of page.blobs) {
      const [slug, sourceId, date] = key.split("/");
      // לחיצות שנשמרו בשם הארוך הקודם מצטרפות לשם הקצר.
      const source = findSource(sourceId, slug)?.id ?? sourceId;
      const days = ((out[slug] ??= {})[source] ??= {});
      days[date] = (days[date] ?? 0) + 1;
    }
  }
  return out;
}
