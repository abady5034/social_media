import { HydratedDocument } from "mongoose";
import { BadRequestException, IUser } from "../../common/index.js";
import { DatabaseRepo } from "../../database/db.repo.js";
import { userModel } from "../../database/model/user.model.js";
import { BlockParamsDTO } from "./blocked.validation.js";

class BlockService {
    private readonly userRepo: DatabaseRepo<IUser>
    constructor() {
        this.userRepo = new DatabaseRepo<IUser>(userModel)
    }

    async block(user: HydratedDocument<IUser>, params: BlockParamsDTO) {
        let { id } = params
        let userFollow = await this.userRepo.exists({ filter: { id } })
        if (user.blocked?.includes(userFollow.id)) throw new BadRequestException({ message: "Erorr , You Block him Already" })
        if (user.followers?.includes(userFollow.id)) {
            user.followers?.filter((ele: string) => ele !== String(userFollow._id))
            user.followersCount = (user.followersCount ?? 0) - 1
            userFollow.followers?.filter((ele: string) => ele !== String(user._id))
            userFollow.followersCount = (userFollow.followersCount ?? 0) - 1
        }
        user.blocked?.push(String(userFollow._id))
        await user.save()
        return { message: "You Block him Successfily" }
    }

    async unblock(user: HydratedDocument<IUser>, params: BlockParamsDTO) {
        let { id } = params
        let userFollow = await this.userRepo.exists({ filter: { id } })
        if (user.blocked?.includes(userFollow.id)) {
            user.blocked?.filter((ele: string) => ele !== String(userFollow._id))
            user.save()
            return { message: "You Unblock him Successfily" }
        } else {
            throw new BadRequestException({ message: "Erorr" })
        }
    }
}

export default new BlockService()