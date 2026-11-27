// Cria as tabelas no banco indicado por DATABASE_URL.
import { readFile } from "node:fs/promises";
import pg from "pg";

if (!process.env.DATABASE_URL) {
  console.error("Defina DATABASE_URL (veja o arquivo .env.example).");
  process.exit(1);
}

const schema = await readFile(new URL("./schema.sql", import.meta.url), "utf8");
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
await client.query(schema);
await client.end();
console.log("Tabelas prontas.");
