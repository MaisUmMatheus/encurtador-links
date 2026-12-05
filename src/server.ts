// Ponto de entrada da aplicação: cria o servidor HTTP e registra as rotas.
import Fastify from "fastify";
import { env } from "./env.js";
import { prisma } from "./lib/prisma.js";

const app = Fastify({ logger: true });

// Rota de saúde: serve para saber se o servidor está no ar
// e se ele consegue falar com o banco de dados.
app.get("/health", async () => {
  await prisma.$queryRaw`SELECT 1`;
  return { status: "ok", database: "conectado" };
});

app
  .listen({ port: env.PORT, host: "0.0.0.0" })
  .then(() => console.log(`Servidor rodando em http://localhost:${env.PORT}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
