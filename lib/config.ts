const config = {
  env: {
    db: {
      username: process.env.NODE_ENV,
      host: process.env.DB_HOST,
      password: process.env.DB_PASSWORD,
      url: process.env.DB_URL,
    },
    apiEndpoint: process.env.NEXT_PUBLIC_API_ENDPOINT,
    imgproxyEndpoint: process.env.NEXT_PUBLIC_IMGPROXY_ENDPOINT,
    redisUrl: process.env.REDIS_URL,
  },
};

console.log(process.env.NEXT_PUBLIC_IMGPROXY_ENDPOINT);

export default config;
