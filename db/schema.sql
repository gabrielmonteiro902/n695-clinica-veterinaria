CREATE TABLE IF NOT EXISTS tutores (
  id        SERIAL PRIMARY KEY,
  nome      VARCHAR(100) NOT NULL,
  telefone  VARCHAR(20)  NOT NULL,
  endereco  VARCHAR(160)
);

-- Um tutor tem vários animais; cada animal pertence a um tutor.
-- ON DELETE RESTRICT impede, no próprio banco, excluir um tutor com animais.
CREATE TABLE IF NOT EXISTS animais (
  id               SERIAL PRIMARY KEY,
  tutor_id         INTEGER     NOT NULL REFERENCES tutores (id) ON DELETE RESTRICT,
  nome             VARCHAR(60) NOT NULL,
  especie          VARCHAR(40) NOT NULL,
  raca             VARCHAR(60),
  data_nascimento  DATE
);

CREATE INDEX IF NOT EXISTS animais_tutor_id_idx ON animais (tutor_id);
