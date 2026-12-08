import { safeEqual, makeSessionCookie, clearCookie, isAdmin, json } from "../_auth.js";

// GET: am I logged in?
export async function onRequestGet({ request, env }) {
  return json({ admin: await isAdmin(request, env), configured: !!(env.ADMIN_SECRET && env.CV_CONFIG) });
}

// POST {secret}: log in
export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_SECRET) return json({ error: "ADMIN_SECRET is not set on the server" }, 500);
  let body = {};
  try { body = await request.json(); } catch (e) {}
  if (typeof body.secret !== "string" || !(await safeEqual(body.secret, env.ADMIN_SECRET))) {
    await new Promise(r => setTimeout(r, 800)); // slow down guessing
    return json({ error: "Wrong secret" }, 401);
  }
  return json({ ok: true }, 200, { "Set-Cookie": await makeSessionCookie(env) });
}

// DELETE: log out
export async function onRequestDelete() {
  return json({ ok: true }, 200, { "Set-Cookie": clearCookie });
}
