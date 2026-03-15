const cloudProvider = require("./whatsappCloudProvider.js");
const evolutionProvider = require("./whatsappEvolutionProvider.js");
const provider = process.env.WHATSAPP_PROVIDER || "cloud";
function getWhatsappProvider(){

    switch(provider){
        case "cloud":
            return cloudProvider;
        case "evolution":
            return evolutionProvider;
        default:
            throw new Error("Provider de whatsapp no soportado");
    }
}
module.exports = getWhatsappProvider();