import { Types } from "mongoose";
import { RequestStatusEnum } from "..";

export interface IRequestModel {
    _id?: string
    body: string
    senderId: string | Types.ObjectId
    reciverId: string | Types.ObjectId
    status?: RequestStatusEnum
    created_at?: string
    updated_at?: string
    deleted_at?: string | undefined
}