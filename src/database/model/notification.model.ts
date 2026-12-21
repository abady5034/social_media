import { model, Schema, Types } from "mongoose";
import { INotification } from "../../common/index";



const notificationSchema = new Schema<INotification>({
    senderId: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    recipientId: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    image: [String],
    targetId: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    type: {
        type: String
    },
    isRead: {
        type: Boolean,
        required: false,
        default: false
    },
    deleted_at: {
        type: Date,
        default: null
    }
}, {
    timestamps: true,
    strict: true
})

export const notificationModel = model<INotification>("notification", notificationSchema)