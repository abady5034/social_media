import Router, { Request, Response } from "express"
import postService from "./post.service"
import { auth, IRequest, IUser, response, validation } from "../../common/index"
import { AllUserPostDTO, BlocCommentDTO, blockCommentSchema, CreatePostDTO, createPostSchema, DeletePostParamsDTO, deletePostSchema, GetPostDTO, getPostSchema, mePostsSchema, UpdatePostBodyDTO, UpdatePostParamsDTO, updatePostSchema } from "./post.validation"
import { HydratedDocument } from "mongoose"

const router = Router()

router.get("/helth-check", async (req: Request, res: Response) => {
    res.json({ message: "Done from post.controller" })
})

router.post("/create-post", validation({ schema: createPostSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await postService.createPost(req.user as IUser, req.body as CreatePostDTO)
    response({ res, ...data })
})

router.put("/blockComment", validation({ schema: blockCommentSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await postService.blockComment(req.user as HydratedDocument<IUser>, req.query as BlocCommentDTO)
    response({ res, ...data })
})

router.get("/me/posts", validation({ schema: mePostsSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await postService.allMyPosts(req.user as IUser)
    response({ res, ...data })
})

router.get("/:userId/posts", auth, async (req: IRequest, res: Response) => {
    let data = await postService.allUserPosts(req.user as IUser, req.params as AllUserPostDTO)
    response({ res, ...data })
})

router.get("/:id", validation({ schema: getPostSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await postService.getPost(req.user as IUser, req.params as GetPostDTO)
    response({ res, ...data })
})

router.put("/:postId", validation({ schema: updatePostSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await postService.updatePost(req.user as IUser, req.params as UpdatePostParamsDTO, req.body as UpdatePostBodyDTO)
    response({ res, ...data })
})

router.delete("/:postId", validation({ schema: deletePostSchema }), auth, async (req: IRequest, res: Response) => {
    let data = await postService.deletePost(req.user as IUser, req.params as DeletePostParamsDTO)
    response({ res, ...data })
})

export default router