const usuarios = [
    {
        id: 1,
        nome: 'Weslley Santos',
        email: 'weslleysantos@gmail.com',
        senha: 'weslley@123',
        expirado: false
    },
    {
        id: 2,
        nome: 'Júlio de Lima',
        email: 'juliolima@gmail.com',
        senha: 'julio@123',
        expirado: false
    },
    {
        id: 3,
        nome: 'Matheus Leão',
        email: 'matheusleao@gmail.com',
        senha: 'matheus@123',
        expirado: false
    },
    {
        id: 4,
        nome: 'Fernanda Aguiar',
        email: 'fernandaaguiar@gmail.com',
        senha: 'fernanda@123',
        expirado: true
    },
    {
        id: 5,
        nome: 'Adriano Queiroz',
        email: 'adrianoqueiroz@gmail.com',
        senha: 'adriano@123',
        expirado: false
    },
]

export function realizarLogin(email, senha) {
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios.at(i).email == email && usuarios.at(i).senha == senha) {
            if (usuarios.at(i).expirado == true) {
                return 'Renove suas credenciais.';
            }
            return 'O login foi realizado com sucesso!';
        }
    }
    return 'As credenciais estão incorretas.';
}