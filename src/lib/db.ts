import { SQL } from "bun";
import { env } from "../config/env";
import { logger } from "./logger";

const db = new SQL(env.dbUrl, {
	max: 1,
	idleTimeout: 30,
	connectionTimeout: 10,

	onconnect: () => {
		logger.info("PostgresDB Connected Successfully.");
	},

	onclose: (err) => {
		logger.info(`PostgresDB Connection Close: ${err}`);
	},
});

async function checkDBConnection() {
	const result = await db`SELECT NOW() AS current_time`;
	console.log(`PostgresDB Connection Checked : ${result[0].current_time}`);
}

export { db, checkDBConnection }