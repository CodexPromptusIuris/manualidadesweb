const functions = require("firebase-functions");
const mercadopago = require("mercadopago");

mercadopago.configure({
  access_token: functions.config().mp.token
});

exports.crearPreferencia = functions.https.onRequest(async (req, res) => {
  try {
    const { carrito } = req.body;

    const preference = {
      items: carrito.map(p => ({
        title: p.nombre,
        quantity: 1,
        unit_price: Number(p.precio),
        currency_id: "CLP"
      })),
      back_urls: {
        success: "https://TU_WEB.web.app/exito.html",
        failure: "https://TU_WEB.web.app/error.html",
        pending: "https://TU_WEB.web.app/pendiente.html"
      },
      auto_return: "approved"
    };

    const r = await mercadopago.preferences.create(preference);
    res.json({ init_point: r.body.init_point });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});