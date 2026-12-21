import { GraphQLEnumType, GraphQLInt, GraphQLString } from "graphql";
import { RoleEnum } from "../../../common/index.js";

export const createPostArgs = {
    name: {
        type: GraphQLString
    },
    age: {
        type: GraphQLInt
    },
    role: {
        type: new GraphQLEnumType({
            name: "Role_Enum",
            values: {
                admin: { value: RoleEnum.admin },
                user: { value: RoleEnum.user },
            }
        })
    }
}