const { cookie, send } = require("../lib/auth");
module.exports = (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Método no permitido" });
  res.setHeader("Set-Cookie", cookie("", 0));
  return send(res, 200, { ok: true });
};
