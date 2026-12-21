import { HydratedDocument } from "mongoose";
import { BadRequestException, IRequestModel, IUser, PrivacyAccountEnum, RequestStatusEnum } from "../../common/index";
import { DatabaseRepo } from "../../database/db.repo";
import { userModel } from "../../database/model/user.model";
import { FollowParamsDTO, RequestFollowBodyDTO, RequestFollowParamsDTO } from "./follower.validation";
import { requestModel } from "../../database/model/request.model.js";

class FollowService {
    private readonly userRepo: DatabaseRepo<IUser>
    private readonly requestRepo: DatabaseRepo<IRequestModel>
    constructor() {
        this.userRepo = new DatabaseRepo<IUser>(userModel)
        this.requestRepo = new DatabaseRepo<IRequestModel>(requestModel)
    }

    async follow(user: HydratedDocument<IUser>, params: FollowParamsDTO) {
        /*
         * abady ===> follow ===> omar
         * abady => user
         * omar  => userFollow
         */
        let { id } = params
        let userFollow = await this.userRepo.exists({ filter: { id } })
        if (user.followers?.includes(userFollow.id)) throw new BadRequestException({ message: "You Already Follow him" })
        if (userFollow.followers?.includes(String(user._id))) throw new BadRequestException({ message: "You Already Follow him" })
        if (user.blocked?.includes(userFollow.id)) throw new BadRequestException({ message: "Erorr , You Block him" })
        if (userFollow.blocked?.includes(String(user._id))) throw new BadRequestException({ message: "Erorr , He Block You" })
        if (userFollow.privacyAccount == PrivacyAccountEnum.private) {
            await this.requestRepo.create({ data: { senderId: String(user._id), reciverId: params.id, body: `${user.name} sent a friend request to ${userFollow.name}` } })
            return { message: "The Requset Send Done" }
        } else {
            userFollow.followers?.push(String(user._id))
            userFollow.followersCount = (userFollow.followersCount ?? 0) + 1
            await userFollow.save()
            user.followers?.push(String(userFollow._id))
            user.followersCount = (user.followersCount ?? 0) + 1
            await user.save()
            return { message: "You Follow him Successfily" }
        }
    }

    async requestFollow(user: HydratedDocument<IUser>, params: RequestFollowParamsDTO, body: RequestFollowBodyDTO) {
        let request = await this.requestRepo.exists({ filter: { id: params.requestId } })
        let userFollow = await this.userRepo.exists({ filter: { id: body.followerId } })
        switch (body.request) {
            case "accepted":
                request.status = RequestStatusEnum.accepted
                user.followers?.push(userFollow.id)
                user.followersCount = (user.followersCount ?? 0) + 1
                await request.save()
                userFollow.followers?.push(String(user._id))
                userFollow.followersCount = (userFollow.followersCount ?? 0) + 1
                await request.save()
                await userFollow.save()
                return { message: "You Friends now" }
            default:
                request.status = RequestStatusEnum.unaccepted
                await request.save()
                return { message: "The Request Unaccepted Done" }
        }
    }

    async unfollow(user: HydratedDocument<IUser>, params: FollowParamsDTO) {
        let { id } = params
        let userFollow = await this.userRepo.exists({ filter: { id } })
        if (user.followers?.includes(userFollow.id)) throw new BadRequestException({ message: "You Already Follow him" })
        if (userFollow.followers?.includes(String(user._id))) throw new BadRequestException({ message: "You Already Follow him" })
        if (user.blocked?.includes(userFollow.id)) throw new BadRequestException({ message: "Erorr , You Block him" })
        userFollow.followers?.filter((ele: string) => ele !== String(userFollow._id))
        userFollow.followersCount = (userFollow.followersCount ?? 0) - 1
        await userFollow.save()
        user.followers?.filter((ele: string) => ele !== id)
        user.followersCount = (user.followersCount ?? 0) - 1
        await user.save()
        return { message: "You Unfollow him Successfily" }
    }
}


export default new FollowService()