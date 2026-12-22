import pino from "pino";
import { env } from "../config/env.ts";

const transport = pino.transport({
	targets: [
		{
			target: "pino-pretty",
			level: env.logLevel,
			options: {
				colorize: true,
				translateTime: "SYS:standard",
			},
		},
		{
			target: "pino/file",
			level: env.logLevel,
			options: {
				destination: "./log/app.log",
				mkdir: true,
			},
		},
	],
});

const logger = pino(transport);

export { logger };
