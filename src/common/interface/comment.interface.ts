import { Types } from "mongoose"

export interface IComment {
    _id?: string
    content: string
    image?: string[]
    ownerId: string | Types.ObjectId
    postId: string | Types.ObjectId
    parentCommentId?: string | Types.ObjectId
    likeCount?: number
    createdAt?: string
    updatedAt?: string
    deleted_at?: string | undefined

}