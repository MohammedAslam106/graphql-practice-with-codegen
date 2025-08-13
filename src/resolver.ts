

import { Todo, User, Resolvers } from "./generated/graphql.js";
import { queryResolvers } from "./resolvers/query-resolver.js";
import { mutationResolvers } from "./resolvers/mutation-resolver.js";

// interface TodoType {
//     _id?: ObjectId;
//     id?: string;
//     title: string;
//     description: string;
//     completed: Boolean;
//     userId:string;
// }

// interface UserType{
//     _id?: ObjectId;
//     id?: string;
//     name:string;
//     username:string;
//     email:string;
// }

const resolvers:Resolvers = {
    User: {
        id: (parent:User) => parent.id ?? parent._id?.toString(),
    },
    Todo: {
        id: (parent:Todo) => parent.id ?? parent._id?.toString(),
    },
    Query: queryResolvers,
    Mutation: mutationResolvers,
};

export default resolvers;
