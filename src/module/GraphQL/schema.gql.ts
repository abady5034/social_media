import { GraphQLObjectType, GraphQLSchema } from "graphql";
import { postGraphQL } from "../post/gql/post.gql";

export const graphQLSchema = new GraphQLSchema({
    query: new GraphQLObjectType({
        name: "GraphQLQuery",
        description: "This is graphql Schema",
        fields: {
            ...postGraphQL.register()
        }
    })
})