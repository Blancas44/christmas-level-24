const { makeSession, cookie, send } = require("../lib/auth");

module.exports = (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Método no permitido" });
  const { player, password } = req.body || {};
  if (!["rita", "andrew"].includes(player) || typeof password !== "string") {
    return send(res, 400, { error: "Datos incompletos" });
  }
  const envName = player === "rita" ? "RITA_PASSWORD" : "ANDREW_PASSWORD";
  const expected = process.env[envName];
  if (!expected || password.length > 200 || password !== expected) {
    return send(res, 401, { error: "Jugador o contraseña incorrectos" });
  }
  const session = makeSession(player);
  res.setHeader("Set-Cookie", cookie(session, 8 * 60 * 60));
  return send(res, 200, { ok: true, player });
};
