const whatsappService = require("./../services/whatsappService");
async function enviarMensaje(req,res){
    try {
        const { numero, mensaje } = req.body;
        if (!numero || !mensaje) {
            return res.status(400).json({ success: false, mensaje: "debes enviar un numero y un mensaje" });
        }

       // return res.json({numero,mensaje})

       // procesar 

       const response = await whatsappService.enviarMensajeWhatsapp(numero,mensaje);


        return res.status(200).json({ success: true, data: response })

    } catch (error) {
        console.log(error.response.data);
    }

}

module.exports = {
    enviarMensaje
}