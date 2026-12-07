import Redis from "ioredis";
import { env } from "../config/env";

export const redis = new Redis(env.redisUrl!, {
  // Fail fast instead of queueing/hanging requests when Redis is down.
  maxRetriesPerRequest: 1,
  connectTimeout: 5000,
});

// Without a listener, ioredis connection errors are noisy/unhandled.
redis.on("error", (err) => {
  console.error("Redis error:", err.message);
});
