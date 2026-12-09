import redis from 'ioredis';

const redisClient = new redis(process.env.Redis_URL);

redisClient.on('connect', () => {
  console.log('Connected to Redis');
});

redisClient.on('error', (err) => {
  console.error('Redis error:', err);
});

export default redisClient;