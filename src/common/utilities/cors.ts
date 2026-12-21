import cors from "cors";
import { env } from "../../config/env.service.js";
export const corsOrigin = cors({
    origin: env.origin,
});
