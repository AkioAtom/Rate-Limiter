import Elysia from "elysia";

const healthRouter = new Elysia({ prefix: "/health" }).get("/", () => {
	return {
		success: true,
		message: "Server health good.",
	};
});

export { healthRouter };
