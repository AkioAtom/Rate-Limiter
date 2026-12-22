import { RedisClient } from "bun";
import { env } from "../config/env";
import { logger } from "./logger";

const redisClient = new RedisClient(env.redisUrl);

redisClient.onconnect = () => {
	logger.info("Redis client connected.");
};

redisClient.onclose = (err) => {
	if (err) {
		logger.error(`Redis client error: ${err}`);
		return;
	}
	logger.info("Redis client connection close.");
};

async function createRedisConnection(): Promise<void> {
	await redisClient.connect();

	const ping = await redisClient.ping();
	logger.info(`Redis ping response ; ${ping}`);
}

async function closeRedisConnection() {
	await redisClient.close();
}

export { createRedisConnection, closeRedisConnection };
