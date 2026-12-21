import express from "express";
import type { Response, Request } from "express";
import authRouter from "./module/auth/auth.controller";
import userRouter from "./module/user/user.controller";
import postRouter from "./module/post/post.controller";
import commentRouter from "./module/comment/comment.controller";
import followRouter from "./module/follower/follower.controller";
import blockedRouter from "./module/blocked/blocked.controller";
import { globalHandlingError, limit, corsOrigin, redis } from "./common/index";
import { dbConnection } from "./database/connection";
import { env } from "./config/env.service";

const app = express();
const port: number = env.port;

app.use(globalHandlingError);
app.use(limit);
app.use(corsOrigin);
app.use(express.json());
app.use("/auth", authRouter);
app.use("/user", userRouter);
app.use("/post", postRouter);
app.use("/comment", commentRouter);
app.use("/follow", followRouter);
app.use("/blocke", blockedRouter);

dbConnection();
redis.connect();

app.post("/", async (req: Request, res: Response): Promise<Response> => {
  return res.status(200).json({ message: "Done", data: req.body.num });
});



app.listen(port, () => {
  console.log("Server is running");
});

