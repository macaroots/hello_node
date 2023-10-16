const Estudante = require('../Estudante');

class EstudantesDAO {
    constructor(conexoes) {
        this.conexoes = conexoes;
    }

    validar(estudante) {
        if (!estudante.nome) {
            throw new Error('Nome não pode ser em branco');
        }
        if (estudante.nota1 < 0 || estudante.nota1 > 10 ||
            estudante.nota2 < 0 || estudante.nota2 > 10) {
            throw new Error('Notas devem estar entre 0 e 10');
        }
    }
    inserir(estudante) {
        this.validar(estudante);
        
        
    }
    async listar() {
        const estudantes = [];
        const conexao = await this.conexoes.getConnection();
        const [linhas] = await conexao.execute(
          'SELECT * FROM usuarios WHERE usuario = ? AND senha = ?',
          [usuario, senha]
        );
        for (let linha of linhas) {
            estudantes.push(new Estudante(...linha));
        }
        return estudantes;
    }
    alterar(id, estudante) {
        this.validar(estudante);
        this.getEstudantes()[id - 1] = estudante;
    }
    apagar(id) {
        this.getEstudantes().splice(id - 1, 1);
    }
    procurar(id) {
        return this.getEstudantes()[id - 1];
    }
}

module.exports = EstudantesDAO;