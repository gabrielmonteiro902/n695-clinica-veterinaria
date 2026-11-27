// Testa o serviço Web de ponta a ponta. A aplicação precisa estar rodando.
import assert from "node:assert/strict";
import { test } from "node:test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";

async function call(path, method = "GET", body) {
  const response = await fetch(`${BASE_URL}/api${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  const data = response.status === 204 ? null : await response.json();
  return { status: response.status, data };
}

test("tutor e animal: criar, listar, atualizar, excluir e regras", async () => {
  const tutor = await call("/tutores", "POST", { nome: "Teste Automatizado", telefone: "85999998888" });
  assert.equal(tutor.status, 201);
  assert.equal(tutor.data.telefone, "(85) 99999-8888");
  const tutorPath = `/tutores/${tutor.data.id}`;

  const list = await call("/tutores");
  assert.ok(list.data.some((item) => item.id === tutor.data.id));

  const updated = await call(tutorPath, "PUT", { nome: "Tutor Editado", telefone: "(85) 3222-1000" });
  assert.equal(updated.data.nome, "Tutor Editado");

  const animal = await call(`${tutorPath}/animais`, "POST", {
    nome: "Rex",
    especie: "Cachorro",
    dataNascimento: "2020-05-31",
  });
  assert.equal(animal.status, 201);
  assert.equal(animal.data.dataNascimento, "2020-05-31");
  const animalPath = `/animais/${animal.data.id}`;

  assert.equal((await call(`${tutorPath}/animais`)).data.length, 1);

  const renamed = await call(animalPath, "PUT", { nome: "Rex II", especie: "Cachorro" });
  assert.equal(renamed.data.nome, "Rex II");

  const blocked = await call(tutorPath, "DELETE");
  assert.equal(blocked.status, 409);
  assert.match(blocked.data.mensagem, /animais cadastrados/);

  assert.equal((await call(animalPath, "DELETE")).status, 204);
  assert.equal((await call(tutorPath, "DELETE")).status, 204);
  assert.equal((await call(tutorPath)).status, 404);
  assert.equal((await call(animalPath)).status, 404);
});

test("campos obrigatórios e telefone inválido", async () => {
  const empty = await call("/tutores", "POST", {});
  assert.equal(empty.status, 400);
  assert.deepEqual(Object.keys(empty.data.campos).sort(), ["nome", "telefone"]);

  const phone = await call("/tutores", "POST", { nome: "Ana", telefone: "1234" });
  assert.equal(phone.status, 400);
  assert.match(phone.data.campos.telefone, /Telefone inválido/);
});

test("data inválida ou no futuro, JSON quebrado e registros inexistentes", async () => {
  const tutor = await call("/tutores", "POST", { nome: "Datas", telefone: "85988887777" });
  const path = `/tutores/${tutor.data.id}`;

  for (const dataNascimento of ["2999-01-01", "2021-02-30"]) {
    const animal = await call(`${path}/animais`, "POST", { nome: "Mia", especie: "Gato", dataNascimento });
    assert.equal(animal.status, 400);
    assert.ok(animal.data.campos.dataNascimento);
  }

  assert.equal((await call("/tutores", "POST", "{quebrado")).status, 400);
  assert.equal((await call("/tutores/abc")).status, 404);
  assert.equal((await call("/tutores/999999/animais", "POST", { nome: "X", especie: "Gato" })).status, 404);
  assert.equal((await call(path, "DELETE")).status, 204);
});
