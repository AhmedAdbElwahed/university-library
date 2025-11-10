import { createClient } from "redis";
import config from "@/lib/config";

const redis = createClient();

redis.on("error", (err) => console.error("Redis Client Error:", err));

await redis.connect();

export default redis;
