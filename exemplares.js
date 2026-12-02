
import { Livros } from "./livros.js";

export class Exemplares {
    #idExemplar;
    #livroPertence;
    #status;

    constructor(idExemplar, livroPertence) {
        this.idExemplar = idExemplar;
        this.livroPertence = livroPertence;
        this.#status = "Disponível";
    }

    get idExemplar() {
        return this.#idExemplar;
    }

    set idExemplar(novoId) {
        if (
            typeof novoId !== "number" ||
            !Number.isInteger(novoId) ||
            novoId <= 0
        ) {
            throw new Error("O ID do exemplar deve ser um número inteiro positivo");
        }

        this.#idExemplar = novoId;
    }

    get livroPertence() {
        return this.#livroPertence;
    }

    set livroPertence(novoLivro) {
        if (!(novoLivro instanceof Livros)) {
            throw new Error("O exemplar deve estar associado a um livro válido");
        }

        this.#livroPertence = novoLivro;
    }

    get status() {
        return this.#status;
    }

    emprestar() {
        if (this.#status !== "Disponível") {
            throw new Error("Este exemplar não está disponível");
        }

        this.#status = "Emprestado";

        return "Exemplar emprestado com sucesso!";
    }

    devolver() {
        if (this.#status !== "Emprestado") {
            throw new Error("Este exemplar não está emprestado");
        }

        this.#status = "Disponível";

        return "Exemplar devolvido com sucesso!";
    }

    consultarExemplares() {
        return `Exemplar: ${this.idExemplar}
Status: ${this.status}`;
    }
}
