import Redis from "ioredis";
import { env } from "../config/env";

const url = env.redisUrl!;
const needsTls = url.includes("upstash.io") && !url.startsWith("rediss://");

export const redis = new Redis(url, {
  maxRetriesPerRequest: 1,
  connectTimeout: 5000,
  enableOfflineQueue: false,
  retryStrategy: (times) => Math.min(times * 500, 5000),
  ...(needsTls ? { tls: {} } : {}),
});
redis.on("error", (e) => console.error("Redis error:", e.message));
