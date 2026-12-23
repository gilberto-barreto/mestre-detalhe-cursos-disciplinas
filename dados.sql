BEGIN;

INSERT INTO instituicao (tx_sigla, tx_descricao)
VALUES ('IFS', 'Instituto Federal de Sergipe');

INSERT INTO tipo_curso (tx_descricao)
VALUES ('Tecnólogo');

INSERT INTO tipo_disciplina (tx_descricao)
VALUES ('Obrigatória');

INSERT INTO curso
(id_instituicao, id_tipo_curso, tx_descricao)
VALUES
(1, 1, 'Análise e Desenvolvimento de Sistemas'),
(1, 1, 'Redes de Computadores');

INSERT INTO disciplina
(id_curso, id_tipo_disciplina, tx_sigla,
 tx_descricao, in_periodo, in_carga_horaria)
VALUES
(1, 1, 'PROG1', 'Programação I', 1, 80),
(1, 1, 'BD1', 'Banco de Dados I', 2, 80),
(1, 1, 'WEB', 'Desenvolvimento Web', 3, 80),
(2, 1, 'RED1', 'Fundamentos de Redes', 1, 80),
(2, 1, 'SEG', 'Segurança de Redes', 2, 60);

COMMIT;