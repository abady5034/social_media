import Router from "express"
import type { Request, Response } from "express"
import { HydratedDocument } from "mongoose"
import { auth, IRequest, IUser, response, validation } from "../../common/index"
import followService from "./follower.service"
import { FollowParamsDTO, followSchema, RequestFollowBodyDTO, RequestFollowParamsDTO, requestFollowSchema } from "./follower.validation"
const router = Router()


router.get("/helth-check", async (req: Request, res: Response) => {
    res.json({ message: "Done from follower.controller" })
})


router.get("/follow/:id", validation({ schema: followSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await followService.follow(req.user as HydratedDocument<IUser>, req.params as FollowParamsDTO)
    response({ res, ...data })
})

router.get("/unfollow/:id", validation({ schema: followSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await followService.unfollow(req.user as HydratedDocument<IUser>, req.params as FollowParamsDTO)
    response({ res, ...data })
})

router.get("/follow-requset/:followId", validation({ schema: requestFollowSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await followService.requestFollow(req.user as HydratedDocument<IUser>, req.params as RequestFollowParamsDTO, req.body as RequestFollowBodyDTO)
    response({ res, ...data })
})

export default router   