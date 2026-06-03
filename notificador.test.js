const {avisarUsuario} = require('./notificador');
const servicoEmail = require('./servicoEmail');

//MOCK
jest.mock('./servicoEmail');

describe('Suíte de testes: Notificação de Usuário com Mocks', () => {

    //Sucesso
    it('Deve retornar sucesso quando o e-mail for enviado (Mock de Sucesso)', () => {
        // Configura o mock para finge que a API retornou true
        servicoEmail.enviarEmailReal.mockReturnValue(true);

        //Regra de negocio
        const resultado = avisarUsuario('Neto');

        // Valida se o retorno bate certo
        expect(resultado).toBe('Usuário avisado com sucesso');
    });

    //Falha
    it('Deve retornar falha quando o servidor externo cair (Mock de Falha)', () => {
        // Configura o mock para fingir que a API retornou false
        servicoEmail.enviarEmailReal.mockReturnValue(false);

        // Regra de negocio
        const resultado = avisarUsuario('Neto');

        // Valida se o retorno de falha vem certo
        expect(resultado).toBe('Falha ao avisar usuário');
    });
});