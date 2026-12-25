import Elysia from "elysia";
import { healthRouter } from "./health.route";

export const apiRouter = new Elysia({ prefix: "/api" }).use(healthRouter);
