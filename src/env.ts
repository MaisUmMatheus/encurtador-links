// Lê as variáveis do arquivo .env e confere se estão todas certas.
// Se faltar alguma, o servidor nem sobe — melhor falhar cedo do que no meio do uso.
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  PORT: z.coerce.number().default(3333),
});

export const env = envSchema.parse(process.env);
