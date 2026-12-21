import { model, Schema, Types } from "mongoose";
import { IRequestModel, RequestStatusEnum } from "../../common/index";



const requestSchema = new Schema<IRequestModel>({
    body: String,
    senderId: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    reciverId: {
        type: String,
        required: true
    },
    status: {
        type: Number,
        enum: RequestStatusEnum,
        default: RequestStatusEnum.pendding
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

export const requestModel = model<IRequestModel>("request", requestSchema)