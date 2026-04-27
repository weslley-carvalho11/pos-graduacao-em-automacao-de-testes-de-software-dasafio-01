import { realizarLogin } from '../src/gerenciamentoDeUsuario.js';
import assert from 'node:assert';

describe('Testes de Gerenciamento de Login de Usuário', () => {
    it('Deve exibir uma mensagem de sucesso do login', () => {
        //Arrange
        const usuario = {
            email: 'juliolima@gmail.com',
            senha: 'julio@123',
        }

        const mensagemEsperada = 'O login foi realizado com sucesso!';

        //Act
        const resultadoLogin = realizarLogin(usuario.email, usuario.senha);

        //Assert
        assert.equal(resultadoLogin, mensagemEsperada);
    });

    it('Deve exibir uma mensagem de aviso para usuário com a credencial expirada', () => {
        //Arrange
        const usuarioCredencialExpirada = {
            email: 'fernandaaguiar@gmail.com',
            senha: 'fernanda@123',
        }
        const mensagemEsperada = 'Renove suas credenciais.';

        //Act
        const resultadoLogin = realizarLogin(usuarioCredencialExpirada.email, usuarioCredencialExpirada.senha);

        //Assert
        assert.equal(resultadoLogin, mensagemEsperada);
    });

    it('Deve exibir uma mensagem para o usuario não encontrado', () => {
        //Arrange
        const UsuarioNaoEncontrado = {
            email: 'zezinho@gmail.com',
            senha: 'zezinho@123',
        }

        const mensagemEsperada = 'As credenciais estão incorretas.';

        //Act
        const resultadoLogin = realizarLogin(UsuarioNaoEncontrado.email, UsuarioNaoEncontrado.senha);

        //Assert
        assert.equal(resultadoLogin, mensagemEsperada);
    });

    it('Deve exibir uma mensagem para o usuário existete mas com a senha incorreta', () => {
        const UsuarioSenhaIncorreta = {
            email: 'adrianoqueiroz@gmail.com',
            senha: 'senhaErrada',
        }
        const mensagemEsperada = 'As credenciais estão incorretas.';

        //Act
        const resultadoLogin = realizarLogin(UsuarioSenhaIncorreta.email, UsuarioSenhaIncorreta.senha);

        //Assert
        assert.equal(resultadoLogin, mensagemEsperada);
    });
});