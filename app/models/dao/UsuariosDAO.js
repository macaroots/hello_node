class UsuariosDAO {
    constructor(conexoes) {
        this.conexoes = conexoes;
    }

    async autenticar(usuario, senha) {
        const conexao = await this.conexoes.getConnection();
        const [linhas] = await conexao.execute(
          'SELECT * FROM usuarios WHERE usuario = ? AND senha = ?',
          [usuario, senha]
        );
        conexao.close();
        return linhas;
    }
}

module.exports = UsuariosDAO;