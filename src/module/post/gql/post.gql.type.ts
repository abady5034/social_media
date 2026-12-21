import { GraphQLInt, GraphQLObjectType, GraphQLString } from "graphql";

export const createPostType = new GraphQLObjectType({
    name: "sayHiType",
    fields: {
        name: {
            type: GraphQLString
        },
        age: {
            type: GraphQLInt
        },
        role: {
            type: GraphQLString
        }
    }
})