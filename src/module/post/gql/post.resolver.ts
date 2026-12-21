import { RoleEnum } from "../../../common/index.js"

class PostResolver {
    constructor() { };
    createPost = (parent: unknown, args: { name: string, age: number, role: RoleEnum }) => {
        let { name, age, role } = args
        return { name, age, role }
    }
}
export default new PostResolver()