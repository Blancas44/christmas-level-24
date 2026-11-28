const { readSession, send } = require("../lib/auth");

module.exports = (req, res) => {
  if (req.method !== "GET") return send(res, 405, { error: "Método no permitido" });
  const session = readSession(req);
  if (!session) return send(res, 401, { error: "Inicia sesión para abrir tu regalo" });

  let data;
  try { data = JSON.parse(process.env.CHRISTMAS_DATA || "{}"); }
  catch { return send(res, 500, { error: "La configuración de regalos no es válida" }); }

  const token = String(req.query.token || "");
  const gift = data.gifts && data.gifts[token];
  if (!gift) return send(res, 404, { error: "Este QR no existe o no es válido" });
  if (gift.player !== session.player) return send(res, 403, { error: "Este regalo pertenece al otro jugador. Cierra sesión e inicia con tu cuenta." });

  res.setHeader("Cache-Control", "no-store, private");
  return send(res, 200, { player: data.players[session.player], playerId: session.player, ...gift });
};
