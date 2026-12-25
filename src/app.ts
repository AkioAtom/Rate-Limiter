import cors from "@elysia/cors";
import { Elysia } from "elysia";

function Application() {
	const app = new Elysia().use(cors()).onError(({ code, set }) => {
		if (code === "NOT_FOUND") {
			set.status = 404;

			return {
				success: false,
				message: "Route not found.",
			};
		}
	});

	return app;
}

export default Application;
