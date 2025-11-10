import redis from "@/lib/redis";

interface RateLimitOptions {
  key: string; // e.g. user IP
  limit: number; // e.g. 10 requests
  window: number; // e.g. 60 seconds
}

export const rateLimit = async ({ key, limit, window }: RateLimitOptions) => {
  const now = Date.now();

  const pipeline = redis.multi();

  pipeline.incr(key);
  pipeline.expire(key, window);

  const [count] = (await pipeline.exec()) as unknown as [number, unknown];

  const remaining = Math.max(limit - count, 0);
  const reset = now + window * 1000;
  const allowed = count <= limit;

  return { allowed, remaining, reset, count };
};
