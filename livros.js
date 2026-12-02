
export class Livros {
    #isbn;
    #titulo;
    #editora;
    #genero;

    constructor(isbn, titulo, editora, genero) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.editora = editora;
        this.genero = genero;
    }

    get isbn() {
        return this.#isbn;
    }

    set isbn(novoIsbn) {
        if (
            typeof novoIsbn !== "number" ||
            !Number.isSafeInteger(novoIsbn) ||
            novoIsbn < 1000000000000 ||
            novoIsbn > 9999999999999
        ) {
            throw new Error("O ISBN deve possuir exatamente 13 dígitos");
        }

        this.#isbn = novoIsbn;
    }

    get titulo() {
        return this.#titulo;
    }

    set titulo(novoTitulo) {
        if (typeof novoTitulo !== "string" || novoTitulo.trim() === "") {
            throw new Error("O título não pode ser vazio");
        }

        this.#titulo = novoTitulo.trim();
    }

    get editora() {
        return this.#editora;
    }

    set editora(novaEditora) {
        if (typeof novaEditora !== "string" || novaEditora.trim() === "") {
            throw new Error("A editora não pode ser vazia");
        }

        this.#editora = novaEditora.trim();
    }

    get genero() {
        return this.#genero;
    }

    set genero(novoGenero) {
        if (typeof novoGenero !== "string" || novoGenero.trim() === "") {
            throw new Error("O gênero não pode ser vazio");
        }

        this.#genero = novoGenero.trim();
    }

    descricao() {
        return `Título: ${this.titulo}
Editora: ${this.editora}
Gênero: ${this.genero}
ISBN: ${this.isbn}`;
    }
}
