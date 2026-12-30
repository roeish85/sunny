// הנתונים של עמוד ‎/stats/. נפתח רק עם הסיסמה שבמשתנה STATS_PASSWORD ב-Netlify.
import { createHmac, timingSafeEqual } from "node:crypto";
import { VIDEOS, SOURCES } from "../lib/videos.mjs";
import { counts, today } from "../lib/clicks.mjs";

const sign = (password) => createHmac("sha256", password).update("sunny-stats").digest("hex");
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const json = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { "cache-control": "no-store", ...headers } });

export default async (req, context) => {
  const password = Netlify.env.get("STATS_PASSWORD");
  if (!password) return json({ error: "not-configured" }, 503);
  const token = sign(password);

  if (req.method === "POST") {
    const body = await req.json().catch(() => null);
    if (!same(sign(String(body?.password ?? "")), token)) return json({ error: "wrong-password" }, 401);
    return json({ ok: true }, 200, {
      "set-cookie": `sunny_stats=${token}; Path=/api/stats; Max-Age=7776000; HttpOnly; Secure; SameSite=Strict`,
    });
  }

  if (!same(context.cookies.get("sunny_stats") ?? "", token)) return json({ error: "login" }, 401);
  return json({
    today: today(),
    live: context.deploy?.context === "production",
    videos: VIDEOS,
    sources: SOURCES,
    counts: await counts(context),
  });
};

export const config = {
  path: "/api/stats",
  method: ["GET", "POST"],
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
