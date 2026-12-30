import { defineMiddleware } from "astro:middleware";

/**
 * The Studio can start Claude with command access, so it only answers this machine's own browser:
 * the Host must be localhost (blocks DNS rebinding), and anything that changes state must be a same-origin
 * JSON request (blocks other websites from posting to it).
 */
const LOCAL = /^(127\.0\.0\.1|localhost)(:\d+)?$/;

export const onRequest = defineMiddleware(({ request, url }, next) => {
  const host = request.headers.get("host") ?? "";
  if (!LOCAL.test(host)) return new Response("Forbidden", { status: 403 });
  if (request.method !== "GET" && request.method !== "HEAD") {
    const origin = request.headers.get("origin");
    const sameOrigin = origin ? LOCAL.test(origin.replace(/^https?:\/\//, "")) && new URL(origin).host === host : false;
    const fetchSite = request.headers.get("sec-fetch-site");
    if (!sameOrigin || (fetchSite && fetchSite !== "same-origin")) return new Response("Forbidden", { status: 403 });
    if (url.pathname.startsWith("/api/") && !(request.headers.get("content-type") ?? "").includes("application/json")) return new Response("Unsupported", { status: 415 });
  }
  return next();
});
