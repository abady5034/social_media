import { BadRequestException, IComment, IPost, IUser, NotFoundException, PrivacyAccountEnum, UnAuthorizedException } from "../../common/index";
import { DatabaseRepo } from "../../database/db.repo";
import { commentModel } from "../../database/model/comment.model";
import { postModel } from "../../database/model/post.model";
import { userModel } from "../../database/model/user.model";
import { CreateCommentBodyDTO, CreateCommentParamsDTO, DeleteCommentParamsDTO, GetAllCommentDTO, GetCommentDTO, GetReplyDTO, UpdateCommentBodyDTO, UpdateCommentParamsDTO } from "./comment.validation";

class CommentService {
    private readonly commentRepo: DatabaseRepo<IComment>
    private readonly postRepo: DatabaseRepo<IPost>
    private readonly userRepo: DatabaseRepo<IUser>
    constructor() {
        this.commentRepo = new DatabaseRepo<IComment>(commentModel)
        this.postRepo = new DatabaseRepo<IPost>(postModel)
        this.userRepo = new DatabaseRepo<IUser>(userModel)
    }

    async createComment(user: IUser, body: CreateCommentBodyDTO, params: CreateCommentParamsDTO) {
        let post = await this.postRepo.exists({ filter: { id: String(params.postId) } })
        if (post.commentBlock) throw new BadRequestException({ message: "Comment on this post is Blocked" })
        let data = await this.commentRepo.create({
            data: {
                content: body.content,
                ownerId: String(user._id),
                postId: String(post._id),
                parentCommentId: String(body.parentCommentId)
            }
        })
        if (!data) throw new BadRequestException({ message: "Error" })
        return { data: data.toJSON() }
    }

    async getComment(user: IUser, params: GetCommentDTO) {
        let comment = await this.commentRepo.exists({ filter: { id: params.commentId } })
        this.verifyComment(String(comment.postId), String(user._id))
        return { data: comment.toJSON() }
    }

    async getAllComment(user: IUser, params: GetAllCommentDTO) {
        this.verifyComment(params.postId, String(user._id))
        let comments = await this.commentRepo.findAll({ filter: { postId: String(params.postId) } })
        if (comments.length <= 0) throw new BadRequestException({ message: "Comment Not Found" })
        return { data: comments }
    }

    async getReply(user: IUser, params: GetReplyDTO) {
        let comment = await this.commentRepo.exists({ filter: { id: params.commentId } })
        this.verifyComment(String(comment.postId), String(user._id))
        let data = await this.commentRepo.findAll({ filter: { parentCommentId: params.commentId } })
        if (data.length >= 0) throw new NotFoundException({ message: "Not Found" })
        return { data }
    }

    async updateComment(user: IUser, params: UpdateCommentParamsDTO, body: UpdateCommentBodyDTO) {
        let comment = await this.commentRepo.exists({ filter: { id: params.commentId } })
        if (String(comment.ownerId) !== String(user._id)) throw new UnAuthorizedException({ message: "You Not Onwer Post" })
        let data = await this.commentRepo.updateOne({ filter: { id: String(comment._id) }, data: body })
        if (!data) throw new BadRequestException({ message: "Error" })
        return { message: "Comment Updated", data: data.toJSON() }
    }

    async deleteComment(user: IUser, params: DeleteCommentParamsDTO) {
        let comment = await this.commentRepo.exists({ filter: { id: params.commentId } })
        if (String(comment.ownerId) !== String(user._id)) throw new UnAuthorizedException({ message: "You Not Onwer Post" })
        await this.commentRepo.deleteAll({ filter: { parentCommentId: String(comment._id) } })
        await this.commentRepo.deleteOne({ filter: { id: String(comment._id) } })
        return { message: "Comment Deleted" }
    }

    async verifyComment(postId: string, userId: string) {
        let post = await this.postRepo.exists({ filter: { id: postId } })
        let user = await this.userRepo.exists({ filter: { id: post.ownerId } })
        if (user.privacyAccount === PrivacyAccountEnum.private && !(user.followers?.includes(userId))) throw new BadRequestException({ message: "User is Private" })
        if (post.commentBlock) throw new BadRequestException({ message: "Comment on this post is blocked" })
    }
}

export default new CommentService()