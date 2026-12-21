import { createPostArgs } from "./post.gql.args.js";
import { createPostType } from "./post.gql.type.js";
import postResolver from "./post.resolver";

class PostGraphQL {
    constructor() {

    }

    register() {
        return {
            sayHi: {
                type: createPostType,
                args: createPostArgs,
                resolve: postResolver.createPost
            }
        }
    }

}

export const postGraphQL =new PostGraphQL()