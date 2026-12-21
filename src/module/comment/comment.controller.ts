import Router from "express"
import commentService from "./comment.service"
import type { Request, Response } from "express"
import { auth, IRequest, IUser, response, validation } from "../../common/index"
import { CreateCommentBodyDTO, CreateCommentParamsDTO, createCommentSchema, DeleteCommentParamsDTO, deleteCommentSchema, GetAllCommentDTO, getAllCommentSchema, GetCommentDTO, getCommentSchema, GetReplyDTO, getReplySchema, UpdateCommentBodyDTO, UpdateCommentParamsDTO, updateCommentSchema } from "./comment.validation"

const router = Router()


router.get("/helth-check", async (req: Request, res: Response) => {
    res.json({ message: "Done from post.controller" })
})

router.post("/create-comment", validation({ schema: createCommentSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await commentService.createComment(req.user as IUser, req.body as CreateCommentBodyDTO, req.params as CreateCommentParamsDTO);
    response({ res, ...data })
})

router.get("/:id", validation({ schema: getCommentSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await commentService.getComment(req.user as IUser, req.params as GetCommentDTO)
    response({ res, ...data })
})

router.get("/post/:id", validation({ schema: getAllCommentSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await commentService.getAllComment(req.user as IUser, req.params as GetAllCommentDTO)
    response({ res, ...data })
})

router.get("/comment/:id", validation({ schema: getReplySchema }), auth, async (req: IRequest, res: Response) => {
    let data = await commentService.getReply(req.user as IUser, req.params as GetReplyDTO)
    response({ res, ...data })
})

router.put("/:postId", validation({ schema: updateCommentSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await commentService.updateComment(req.user as IUser, req.params as UpdateCommentParamsDTO, req.body as UpdateCommentBodyDTO)
    response({ res, ...data })
})

router.delete("/:postId", validation({ schema: deleteCommentSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await commentService.deleteComment(req.user as IUser, req.params as DeleteCommentParamsDTO)
    response({ res, ...data })
})

export default router   