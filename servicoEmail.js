function enviarEmailReal(mensagem) {

    // Finja que aqui há um código que se conecta à internet e demora 5 segundos
    console.log("Enviando e-mail real pago...");
    return true; 

}

module.exports = { enviarEmailReal };