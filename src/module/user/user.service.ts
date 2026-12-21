import { HydratedDocument } from "mongoose";
import { BadRequestException, IUser, NotFoundException, PrivacyAccountEnum } from "../../common/index";
import { DatabaseRepo } from "../../database/db.repo";
import { userModel } from "../../database/model/user.model";
import { GetUserDTO, SearchDTO, UpdateUserDTO } from "./user.validation";

class UserService {
    private readonly dbUser: DatabaseRepo<IUser>
    constructor() {
        this.dbUser = new DatabaseRepo<IUser>(userModel)
    }

    async getProfile(user: HydratedDocument<IUser>) {
        return { data: user.toJSON() }
    }

    async search(user: HydratedDocument<IUser>, query: SearchDTO) {
        let users = await this.dbUser.findAll({
            filter: {
                id: { $ne: user._id },
                name: {
                    $regex: query.name.trim(),
                    $options: "i"
                },
            },
            limit: Number(query.limit),
            select: "name  profileImage  bio"
        })
        if (users.length <= 0) throw new NotFoundException({ message: "Not Found" })
        return { data: users }
    }

    async getUser(params: GetUserDTO) {
        let { id } = params
        let user = await this.dbUser.exists({ filter: { id } })
        return { data: user.toJSON() }
    }

    async updateUser(user: HydratedDocument<IUser>, body: UpdateUserDTO) {
        let data = await this.dbUser.updateOne({ filter: { id: user._id }, data: { $set: body } })
        return { data: data?.toJSON() }
    }

    async priacyControlPrivate(user: HydratedDocument<IUser>) {
        if (user.privacyAccount == PrivacyAccountEnum.private) throw new BadRequestException({ message: `Privacy Account Already ${PrivacyAccountEnum.private}` })
        user.privacyAccount = PrivacyAccountEnum.private
        user.save()
        return { data: user.toJSON() }
    }

    async priacyControlPublic(user: HydratedDocument<IUser>) {
        if (user.privacyAccount == PrivacyAccountEnum.public) throw new BadRequestException({ message: `Privacy Account Already ${PrivacyAccountEnum.public}` })
        user.privacyAccount = PrivacyAccountEnum.public
        user.save()
        return { data: user.toJSON() }
    }

}


export default new UserService()