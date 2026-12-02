import { env } from "$env/dynamic/private";
import { Redis } from "@upstash/redis";

function getRedis() {
  if (!env.KV_REST_API_URL || !env.KV_REST_API_TOKEN) {
    throw new Error("Credenciais do Upstash não configuradas.");
  }
  return new Redis({ url: env.KV_REST_API_URL, token: env.KV_REST_API_TOKEN });
}

export async function getCurrentCounter(): Promise<number> {
  const result = await getRedis().get<number>("current");
  if (result === null) return 0;
  if (!Number.isSafeInteger(result) || result < 0) {
    throw new Error("O contador armazenado é inválido.");
  }
  return result;
}

export async function incrementCurrentCounter(by: number) {
  const result = await getRedis().incrby("current", by);
  return result;
}
