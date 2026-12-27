import { handle } from "../server/routes.mjs";

// The cPanel copy of the site calls this backend from the client's own domain.
const SITES = ["https://spaconnectnepal.com", "https://www.spaconnectnepal.com"];

// Vercel function: vercel.json rewrites /api/<path> here as ?__path=<path>.
export default async function (req, res) {
  res.setHeader("Vary", "Origin");
  if (SITES.includes(req.headers.origin)) {
    res.setHeader("Access-Control-Allow-Origin", req.headers.origin);
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE");
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");
  }
  if (req.method === "OPTIONS") return res.status(204).end();
  const { __path = "", ...query } = req.query || {};
  const out = await handle({ method: req.method, path: `/${[].concat(__path).join("/")}`, query, body: req.body, headers: req.headers });
  res.status(out.status);
  if (out.raw) return res.setHeader("Content-Type", out.type).send(out.raw);
  res.setHeader("Cache-Control", "no-store");
  res.json(out.body);
}
