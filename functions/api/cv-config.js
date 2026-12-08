import { isAdmin, json } from "../_auth.js";

const KEY = "cv-config";

// GET: public. Which projects the CV shows: { picked: [names] } or { picked: null } if never saved.
export async function onRequestGet({ env }) {
  if (!env.CV_CONFIG) return json({ picked: null });
  const raw = await env.CV_CONFIG.get(KEY);
  return json(raw ? JSON.parse(raw) : { picked: null });
}

// PUT {picked: [names]}: admin only.
export async function onRequestPut({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ error: "Not logged in" }, 401);
  if (!env.CV_CONFIG) return json({ error: "KV binding CV_CONFIG is missing" }, 500);
  let body = {};
  try { body = await request.json(); } catch (e) {}
  const picked = Array.isArray(body.picked) ? body.picked.filter(x => typeof x === "string").slice(0, 200).map(s => s.slice(0, 200)) : null;
  if (!picked) return json({ error: "picked must be an array of project names" }, 400);
  const value = { picked, updatedAt: new Date().toISOString() };
  await env.CV_CONFIG.put(KEY, JSON.stringify(value));
  return json(value);
}
