import { HydratedDocument } from "mongoose";
import { BadRequestException, IPost, IUser, PrivacyAccountEnum, UnAuthorizedException } from "../../common/index";
import { DatabaseRepo } from "../../database/db.repo";
import { postModel } from "../../database/model/post.model";
import { userModel } from "../../database/model/user.model";
import { AllUserPostDTO, BlocCommentDTO, CreatePostDTO, DeletePostParamsDTO, GetPostDTO, UpdatePostBodyDTO, UpdatePostParamsDTO } from "./post.validation";

class PostService {
    private userRepo: DatabaseRepo<IUser>
    private postRepo: DatabaseRepo<IPost>
    constructor() {
        this.postRepo = new DatabaseRepo<IPost>(postModel)
        this.userRepo = new DatabaseRepo<IUser>(userModel)
    }

    async createPost(user: IUser, body: CreatePostDTO) {
        let data = await this.postRepo.create({
            data: {
                ownerId: String(user._id),
                title: body.title,
                body: body.body,
                commentBlock: body.comment
            }
        })
        return { message: "Post Created Done", data: { post: data.toJSON() } }
    }

    async blockComment(user: HydratedDocument<IUser>, query: BlocCommentDTO) {
        let post = await this.postRepo.exists({ filter: { id: query.postId } })
        if (String(post.ownerId) !== String(user._id)) throw new UnAuthorizedException({ message: "You Not Onwer Post" })
        if (post.commentBlock === Boolean(query.comment)) throw new BadRequestException({ message: `Comment in post already ${post.commentBlock}` })
        post.commentBlock = Boolean(query.comment)
        await post.save()
        return { message: `Comment on this post is ${query.comment}`, data: post.toJSON() }
    }

    async allMyPosts(user: IUser) {
        let data = await this.postRepo.findAll({ filter: { ownerId: String(user._id) } })
        if (data.length <= 0) throw new BadRequestException({ message: "No Post Found" })
        return { data }
    }

    async allUserPosts(user: IUser, params: AllUserPostDTO) {
        let owner = await this.userRepo.exists({ filter: { id: params.userId } })
        if (owner.privacyAccount === PrivacyAccountEnum.private && !(owner.followers?.includes(String(user._id)))) throw new BadRequestException({ message: "User is Private" })
        let data = await this.postRepo.findAll({ filter: { ownerId: String(params.userId) } })
        if (data.length <= 0) throw new BadRequestException({ message: "No Post Found" })
        return { data }
    }

    async getPost(user: IUser, params: GetPostDTO) {
        let post = await this.postRepo.exists({ filter: { id: params.postId } })
        let owner = await this.userRepo.exists({ filter: { id: post.ownerId } })
        if (owner.privacyAccount === PrivacyAccountEnum.private && !(owner.followers?.includes(String(user._id)))) throw new BadRequestException({ message: "User is Private" })
        return { data: post.toJSON() }
    }

    async updatePost(user: IUser, params: UpdatePostParamsDTO, body: UpdatePostBodyDTO) {
        let post = await this.postRepo.exists({ filter: { id: params.postId } })
        if (String(post.ownerId) !== String(user._id)) throw new UnAuthorizedException({ message: "You Not Onwer Post" })
        let data = await this.postRepo.updateOne({ filter: { id: String(post._id) }, data: body })
        if (!data) throw new BadRequestException({ message: "Error" })
        return { message: "Post Updated", data: data.toJSON() }
    }

    async deletePost(user: IUser, params: DeletePostParamsDTO) {
        let post = await this.postRepo.exists({ filter: { id: params.postId } })
        if (String(post.ownerId) !== String(user._id)) throw new UnAuthorizedException({ message: "You Not Onwer Post" })
        await this.postRepo.deleteOne({ filter: { id: String(post._id) } })
        return { message: "Post Deleted" }
    }


    async verifyPost(postId: string, userId: string) {
        let post = await this.postRepo.exists({ filter: { id: postId } })
        let owner = await this.userRepo.exists({ filter: { id: post.ownerId } })
        if (owner.privacyAccount === PrivacyAccountEnum.private && !(owner.followers?.includes(userId))) throw new BadRequestException({ message: "User is Private" })
    }
}

export default new PostService()