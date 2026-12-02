
export class Emprestimos {
    #exemplar;
    #leitor;
    #status;
    #dataEmprestimo;
    #dataDevolucao;

    constructor(exemplar, leitor) {
        if (!exemplar || typeof exemplar.emprestar !== "function") {
            throw new Error("Exemplar inválido");
        }

        if (!leitor || typeof leitor.nome !== "string") {
            throw new Error("Leitor inválido");
        }

        this.#exemplar = exemplar;
        this.#leitor = leitor;

        this.#dataEmprestimo = new Date().toISOString().split("T")[0];

        const data = new Date();
        data.setDate(data.getDate() + 7);

        this.#dataDevolucao = data.toISOString().split("T")[0];

        this.#status = "Emprestado";

        this.#exemplar.emprestar();
    }

    get exemplar() {
        return this.#exemplar;
    }

    get leitor() {
        return this.#leitor;
    }

    get status() {
        return this.#status;
    }

    get dataEmprestimo() {
        return this.#dataEmprestimo;
    }

    get dataDevolucao() {
        return this.#dataDevolucao;
    }

    get dataPrevistaDevolucao() {
        return this.#dataDevolucao;
    }

    consultar() {
        return `Leitor: ${this.#leitor.nome}
Exemplar: ${this.#exemplar.idExemplar}
Data do empréstimo: ${this.#dataEmprestimo}
Data prevista de devolução: ${this.#dataDevolucao}
Status: ${this.#status}`;
    }

    devolver() {
        if (this.#status !== "Emprestado") {
            throw new Error("Este empréstimo já foi finalizado");
        }

        this.#exemplar.devolver();
        this.#status = "Devolvido";

        return "Empréstimo devolvido com sucesso!";
    }

    renovar() {
        if (this.#status !== "Ativo") {
            throw new Error("Não é possível renovar um empréstimo encerrado");
        }

        const data = new Date(this.#dataDevolucao + "T12:00:00");
        data.setDate(data.getDate() + 7);

        this.#dataDevolucao = data.toISOString().split("T")[0];

        return "Empréstimo renovado com sucesso!";
    }

    finalizarEmprestimo() {
        return `Informações do empréstimo:
Livro: ${this.#exemplar.livroPertence.titulo}
Leitor: ${this.#leitor.nome}
Status: ${this.#status}`;
    }
}
