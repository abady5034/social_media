import Router from "express"
import type { Request, Response } from "express"
import { auth, IRequest, IUser, response, validation } from "../../common/index"
import { HydratedDocument } from "mongoose"
import blockService from "./blocked.service"
import { BlockParamsDTO, blockSchema } from "./blocked.validation.js"
const router = Router()


router.get("/helth-check", async (req: Request, res: Response) => {
    res.json({ message: "Done from blocked.controller" })
})

router.get("/block/:id", validation({ schema: blockSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await blockService.block(req.user as HydratedDocument<IUser>, req.params as BlockParamsDTO)
    response({ res, ...data })
})

router.get("/unblock/:id", validation({ schema: blockSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await blockService.unblock(req.user as HydratedDocument<IUser>, req.params as BlockParamsDTO)
    response({ res, ...data })
})

export default router   