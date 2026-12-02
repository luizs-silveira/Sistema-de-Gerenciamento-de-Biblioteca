
import { Usuarios } from "./usuarios.js";
import { Emprestimos } from "./emprestimos.js";

export class Leitor extends Usuarios {
    #matricula;
    #historico;

    constructor(identificador, nome, email, matricula) {
        super(identificador, nome, email);

        this.matricula = matricula;
        this.#historico = [];
    }

    get matricula() {
        return this.#matricula;
    }

    set matricula(novaMatricula) {
        if (
            typeof novaMatricula !== "number" ||
            !Number.isInteger(novaMatricula) ||
            novaMatricula <= 0
        ) {
            throw new Error("A matrícula deve ser um número inteiro positivo");
        }

        this.#matricula = novaMatricula;
    }

    emprestarExemplar(exemplar) {
        const novoEmprestimo = new Emprestimos(exemplar, this);

        this.#historico.push(novoEmprestimo);

        return novoEmprestimo;
    }

    devolverExemplar(emprestimo) {
        if (!this.#historico.includes(emprestimo)) {
            throw new Error("Este empréstimo não pertence ao leitor");
        }

        return emprestimo.devolver();
    }

    renovarEmprestimo(emprestimo) {
        if (!this.#historico.includes(emprestimo)) {
            throw new Error("Este empréstimo não pertence ao leitor");
        }

        return emprestimo.renovar();
    }

    consultarHistorico() {
        if (this.#historico.length === 0) {
            return "O leitor ainda não possui empréstimos.";
        }

        return this.#historico.map(
            emprestimo => emprestimo.consultar()
        ).join("\n\n");
    }
}
