function checkEnvVar(key: string) {
	const value = Bun.env[key];

	if (!value) {
		throw new Error(`Missing env variable : ${key}`);
	}

	return value;
}

const env = {
	port: Bun.env.PORT ?? "3000",
	logLevel: checkEnvVar("LOG_LEVEL"),
	redisUrl: checkEnvVar("REDIS_URL"),
	dbUrl: checkEnvVar("DB_URL"),
};

export { env };
