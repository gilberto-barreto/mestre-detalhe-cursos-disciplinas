CREATE TABLE instituicao (
    id_instituicao SERIAL PRIMARY KEY,
    tx_sigla VARCHAR(15) NOT NULL,
    tx_descricao VARCHAR(150) NOT NULL
);

CREATE TABLE tipo_curso (
    id_tipo_curso SERIAL PRIMARY KEY,
    tx_descricao VARCHAR(150) NOT NULL
);

CREATE TABLE tipo_disciplina (
    id_tipo_disciplina SERIAL PRIMARY KEY,
    tx_descricao VARCHAR(150) NOT NULL
);

CREATE TABLE curso (
    id_curso SERIAL PRIMARY KEY,
    id_instituicao INTEGER NOT NULL,
    id_tipo_curso INTEGER NOT NULL,
    tx_descricao VARCHAR(150) NOT NULL,

    CONSTRAINT fk_curso_instituicao
      FOREIGN KEY (id_instituicao)
      REFERENCES instituicao(id_instituicao),

    CONSTRAINT fk_curso_tipo
      FOREIGN KEY (id_tipo_curso)
      REFERENCES tipo_curso(id_tipo_curso),

    CONSTRAINT uq_curso
      UNIQUE (id_instituicao, id_tipo_curso, tx_descricao)
);

CREATE TABLE disciplina (
    id_disciplina SERIAL PRIMARY KEY,
    id_curso INTEGER NOT NULL,
    id_tipo_disciplina INTEGER NOT NULL,
    tx_sigla VARCHAR(10) NOT NULL,
    tx_descricao VARCHAR(150) NOT NULL,
    in_periodo INTEGER NOT NULL CHECK (in_periodo >= 1),
    in_carga_horaria INTEGER NOT NULL CHECK (in_carga_horaria >= 40),

    CONSTRAINT fk_disciplina_curso
      FOREIGN KEY (id_curso)
      REFERENCES curso(id_curso),

    CONSTRAINT fk_disciplina_tipo
      FOREIGN KEY (id_tipo_disciplina)
      REFERENCES tipo_disciplina(id_tipo_disciplina)
);