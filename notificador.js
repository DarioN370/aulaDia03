const servicoEmail = require('./servicoEmail');



function avisarUsuario(nome) {

    const mensagem = `Olá ${nome}, seu cadastro foi concluído!`;
    // Dependência externa sendo chamada
    const enviado = servicoEmail.enviarEmailReal(mensagem); 

    if (enviado) {
        return "Usuário avisado com sucesso";
    }
    return "Falha ao avisar usuário";
}

module.exports = { avisarUsuario };