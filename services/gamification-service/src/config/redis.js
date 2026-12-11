import Redis from 'ioredis';

let redis = null;

export function getRedis() {
  if (!redis) {
    redis = new Redis({
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: Number(process.env.REDIS_PORT || 6379),
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });
    redis.on('error', () => {
      // Handled gracefully by callers when Redis is offline
    });
  }
  return redis;
}
