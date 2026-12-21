import { Types } from "mongoose"
import { ReactionPostEnum } from "../index"

export interface IPost {
    _id?: Types.ObjectId
    ownerId: string | Types.ObjectId
    title: string
    content: string
    att: string[]
    reaction: ReactionPostEnum[]
    image?: string | string[]
    groupId?: string | Types.ObjectId
    likeCount?: number
    commentBlock?: boolean
    created_at?: string
    updated_at?: string
    deleted_at?: string | undefined

}