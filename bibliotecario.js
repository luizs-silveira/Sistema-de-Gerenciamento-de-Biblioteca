
import { Usuarios } from "./usuarios.js";
import { Livros } from "./livros.js";
import { Exemplares } from "./exemplares.js";

export class Bibliotecario extends Usuarios {
    #registroFuncional;
    #livros;
    #exemplares;

    constructor(identificador, nome, email, registroFuncional) {
        super(identificador, nome, email);

        this.registroFuncional = registroFuncional;
        this.#livros = [];
        this.#exemplares = [];
    }

    get registroFuncional() {
        return this.#registroFuncional;
    }

    set registroFuncional(novoRegistro) {
        if (
            typeof novoRegistro !== "number" ||
            !Number.isInteger(novoRegistro) ||
            novoRegistro < 0
        ) {
            throw new Error("Registro funcional inválido");
        }

        this.#registroFuncional = novoRegistro;
    }

    cadastrarLivro(isbn, titulo, editora, genero) {
        const novoLivro = new Livros(isbn, titulo, editora, genero);

        const existe = this.#livros.some(
            livro => livro.isbn === isbn
        );

        if (existe) {
            throw new Error("Este livro já está cadastrado");
        }

        this.#livros.push(novoLivro);

        return novoLivro;
    }

    cadastrarExemplar(idExemplar, livro) {
        if (!this.#livros.includes(livro)) {
            throw new Error("Este livro não está cadastrado");
        }

        const existe = this.#exemplares.some(
            exemplar => exemplar.idExemplar === idExemplar
        );

        if (existe) {
            throw new Error("Este ID de exemplar já está cadastrado");
        }

        const novoExemplar = new Exemplares(idExemplar, livro);

        this.#exemplares.push(novoExemplar);

        return novoExemplar;
    }

    consultarEmprestimos(leitor) {
        if (!leitor || typeof leitor.consultarHistorico !== "function") {
            throw new Error("Leitor inválido");
        }

        return leitor.consultarHistorico();
    }
}
