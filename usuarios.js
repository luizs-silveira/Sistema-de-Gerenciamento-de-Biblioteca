
export class Usuarios {
    #identificador;
    #nome;
    #email;

    constructor(identificador, nome, email) {
        this.identificador = identificador;
        this.nome = nome;
        this.email = email;
    }

    get identificador() {
        return this.#identificador;
    }

    set identificador(novoIdentificador) {
        if (
            typeof novoIdentificador !== "number" ||
            !Number.isInteger(novoIdentificador) ||
            novoIdentificador < 0
        ) {
            throw new Error("Identificador inválido");
        }

        this.#identificador = novoIdentificador;
    }

    get nome() {
        return this.#nome;
    }

    set nome(novoNome) {
        if (typeof novoNome !== "string" || novoNome.trim() === "") {
            throw new Error("O nome não pode ser vazio");
        }

        this.#nome = novoNome.trim();
    }

    get email() {
        return this.#email;
    }

    set email(novoEmail) {
        if (
            typeof novoEmail !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(novoEmail.trim())
        ) {
            throw new Error("E-mail inválido");
        }

        this.#email = novoEmail.trim();
    }

    consultarUsuarios() {
        return `Nome: ${this.nome}
E-mail: ${this.email}
Identificador: ${this.identificador}`;
    }
}
