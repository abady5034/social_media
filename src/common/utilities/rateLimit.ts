import rateLimit from "express-rate-limit";

export const limit = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 200,
    message: "Too Many Request",
});
