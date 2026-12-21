import { model, Schema, Types } from "mongoose";
import { IPost } from "../../common/index";



const postSchema = new Schema<IPost>({
    ownerId: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    image: [String],
    groupId: {
        type: Types.ObjectId,
        required: true
    },
    likeCount: {
        type: Number,
        default: 0
    },
    commentBlock: {
        type: Boolean,
        default: false
    },
    deleted_at: {
        type: Date,
        default: null
    }
},
    {
        timestamps: true,
        strict: true
    })

export const postModel = model<IPost>("post", postSchema)