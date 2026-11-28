const crypto = require("crypto");

function sign(value) {
  return crypto.createHmac("sha256", process.env.SESSION_SECRET).update(value).digest("base64url");
}
function makeSession(player) {
  const payload = Buffer.from(JSON.stringify({ player, exp: Date.now() + 8 * 60 * 60 * 1000 })).toString("base64url");
  return payload + "." + sign(payload);
}
function readSession(req) {
  const raw = (req.headers.cookie || "").split(";").map(x => x.trim()).find(x => x.startsWith("cl24_session="));
  if (!raw) return null;
  const value = decodeURIComponent(raw.slice("cl24_session=".length));
  const parts = value.split(".");
  if (parts.length !== 2) return null;
  const expected = sign(parts[0]);
  const a = Buffer.from(parts[1]), b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    if (data.exp < Date.now() || !["rita", "andrew"].includes(data.player)) return null;
    return data;
  } catch { return null; }
}
function cookie(value, maxAge) {
  return `cl24_session=${encodeURIComponent(value)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`;
}
function send(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8").send(JSON.stringify(body));
}
module.exports = { makeSession, readSession, cookie, send };
