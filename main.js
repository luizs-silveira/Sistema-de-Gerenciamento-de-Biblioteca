
import { Bibliotecario } from "./bibliotecario.js";
import { Leitor } from "./leitor.js";

// Criando o bibliotecário
const bibliotecario = new Bibliotecario(
    1,
    "Carlos",
    "carlos@email.com",
    123
);

// Criando o leitor
const leitor = new Leitor(
    2,
    "João",
    "joao@email.com",
    1001
);

// Cadastrando um livro
const livro = bibliotecario.cadastrarLivro(
    9788535914849,
    "Dom Casmurro",
    "Companhia das Letras",
    "Romance"
);

console.log(livro.descricao());

// Cadastrando um exemplar
const exemplar = bibliotecario.cadastrarExemplar(
    1,
    livro
);

console.log(exemplar.consultarExemplares());

// Realizando empréstimo
const emprestimo = leitor.emprestarExemplar(exemplar);

console.log(emprestimo.consultar());

// Renovando empréstimo
console.log(leitor.renovarEmprestimo(emprestimo));

// Consultando histórico
console.log(leitor.consultarHistorico());

// Devolvendo exemplar
console.log(leitor.devolverExemplar(emprestimo));

// Finalizando e mostrando informações
console.log(emprestimo.finalizarEmprestimo());

// // Bibliotecário consultando empréstimos
console.log(bibliotecario.consultarEmprestimos(leitor));
