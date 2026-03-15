const express = require('express');
const router = express.Router();

const whatsappController = require("./../controllers/whatsappController");

router.post("/enviar-mensaje",whatsappController.enviarMensaje)

module.exports = router;