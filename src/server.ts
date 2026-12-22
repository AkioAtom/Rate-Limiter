import Application from "./app";
import { env } from "./config/env";
import { logger } from "./lib/logger";
import { createRedisConnection } from "./lib/redis";

const app = Application();

const port = env.port;

async function startServer() {
	try {
	
		await createRedisConnection();

		app.listen(port, () => {
			logger.info(`Server is running on http://localhost:${port}.`);
			console.log(`Server started...`);
		});
	} catch (err) {
        console.error(`Failed to start server : ${err}`);
        process.exit(1);
	}
}


startServer();