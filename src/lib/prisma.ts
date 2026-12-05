// Conexão única com o banco, reaproveitada pelo app inteiro.
// O "adapter" é a ponte entre o Prisma e o driver do PostgreSQL (pacote "pg").
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import { env } from "../env.js";

const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });

export const prisma = new PrismaClient({ adapter });
