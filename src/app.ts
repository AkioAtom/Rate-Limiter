import cors from "@elysia/cors";
import { Elysia } from "elysia";

function Application() {
    const app = new Elysia()
        .use(cors());
    
    return app;
}

export default Application;
