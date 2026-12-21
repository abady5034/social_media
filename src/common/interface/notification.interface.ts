import { Types } from "mongoose";

export interface INotification {
    _id?: Types.ObjectId | string,
    recipientId: Types.ObjectId | string,
    senderId: Types.ObjectId | string,
    type: string
    targetId: Types.ObjectId | string,
    isRead?: Boolean,
    image?: string[]
    created_at?: string | undefined
    updated_at?: string | undefined
    deleted_at?: string | undefined
}   