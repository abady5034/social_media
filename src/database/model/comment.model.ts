import { model, Schema, Types } from "mongoose";
import { IComment } from "../../common/index";



const commentSchema = new Schema<IComment>({
    ownerId: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    content: {
        type: String,
        required: true
    },
    image: [String],
    postId: {
        type: Types.ObjectId,
        ref: "posts",
        required: true
    },
    parentCommentId: {
        type: Types.ObjectId,
        ref: "comments",
        required: false
    },
    likeCount: {
        type: Number,
        default: 0,
        min: 0
    },
    deleted_at: {
        type: Date,
        default: null
    }
}, {
    timestamps: true,
    strict: true
})

export const commentModel = model<IComment>("comment", commentSchema)